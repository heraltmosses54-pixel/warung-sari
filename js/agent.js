// On-device shop agent: deterministic Bahasa Indonesia + English intent
// parser. No API key, no network — judges can run the full loop instantly.
// An optional LLM (BYOK) can sit on top; every action still goes through
// the same guarded shop operations below, so facts never come from a model.
import { money, budgetBundle, negotiateDelivery, restockPlan, FACTS } from "./data.js";

const NUM_WORDS = { satu:1, dua:2, tiga:3, empat:4, lima:5, enam:6, tujuh:7, delapan:8, sembilan:9, sepuluh:10, one:1, two:2, three:3, four:4, five:5 };

export function findItem(catalog, text) {
  const t = " " + text.toLowerCase() + " ";
  let best = null, bestLen = 0;
  for (const item of catalog) for (const kw of item.keywords)
    if (t.includes(kw) && kw.length > bestLen) { best = item; bestLen = kw.length; }
  return best;
}
export function parseQty(text) {
  const m = text.match(/\b(\d{1,2})\b/);
  if (m) return Math.max(1, parseInt(m[1], 10));
  for (const [w, n] of Object.entries(NUM_WORDS))
    if (new RegExp(`\\b${w}\\b`).test(text.toLowerCase())) return n;
  return 1;
}
export function parseBudget(text) {
  const t = text.toLowerCase().replace(/\./g, "");
  let m = t.match(/(\d+)\s*(ribu|rb|k)\b/); if (m) return parseInt(m[1], 10) * 1000;
  m = t.match(/rp\s*(\d{4,})/); if (m) return parseInt(m[1], 10);
  m = t.match(/\b(\d{5,})\b/); if (m) return parseInt(m[1], 10);
  return null;
}
export function parseDistance(text) {
  const m = text.toLowerCase().match(/(\d+(?:[.,]\d+)?)\s*km/);
  return m ? parseFloat(m[1].replace(",", ".")) : null;
}

// shop = { catalog, cart:Map, subtotal(), add(id,qty)->{ok,msg}, remove(id), clear() }
export function handleMessage(raw, shop) {
  const text = raw.trim(), t = text.toLowerCase();
  const reply = (msg, extra = {}) => ({ msg, ...extra });

  if (/^(halo|hai|hello|hi|selamat|assalamu)/.test(t))
    return reply(`Hello! I'm the ${FACTS.name} shop agent 👋 Ask about stock/prices, say "add 2 noodles", "budget bundle 50k", or "deliver 6 km" — I'll handle it, including negotiating with our courier partner agent. (Bahasa Indonesia juga bisa.)`);

  if (/(jam|buka|tutup|hours|open|alamat|address|lokasi|where)/.test(t))
    return reply(`📍 ${FACTS.address}\n🕐 Open ${FACTS.hours}\n💵 ${FACTS.payment}`);

  // Delivery / courier negotiation (consent handled by UI before this runs
  // when distance > own radius; see app.js).
  const dist = parseDistance(t);
  if (dist !== null || /(antar|kirim|delivery|deliver|ongkir)/.test(t)) {
    if (dist === null) return reply(`Of course! How many km from the shop? Example: "deliver 6 km". Up to 3 km we deliver ourselves; beyond that I negotiate with the ${FACTS.courierName} agent.`);
    const itemCount = [...shop.cart.values()].reduce((a, b) => a + b, 0) || 1;
    const deal = negotiateDelivery({ distanceKm: dist, subtotal: shop.subtotal(), itemCount });
    if (!deal.ok) return reply(`Sorry, ${dist} km is beyond our courier partner's range (max 10 km). Pickup at the shop is free.`, { log: deal.log });
    return reply(`🚚 ${deal.carrier}: delivery fee ${money(deal.fee)}, ETA ${deal.eta}. I've set it in the order panel — just check out.`, { log: deal.log, delivery: { distanceKm: dist, fee: deal.fee, eta: deal.eta, carrier: deal.carrier } });
  }

  // Budget bundle
  const budget = parseBudget(t);
  if (budget && /(paket|hemat|budget|belanja|bundle|dapat apa)/.test(t)) {
    const b = budgetBundle(shop.catalog, budget);
    if (!b.lines.length) return reply(`A ${money(budget)} budget doesn't cover even our cheapest item yet.`);
    const names = b.lines.map(l => { const i = shop.catalog.find(x => x.id === l.id); return `${l.qty}× ${i.enName}`; }).join(", ");
    for (const l of b.lines) shop.add(l.id, l.qty);
    return reply(`🧺 Budget bundle (paket hemat) ${money(budget)}: ${names} = ${money(b.total)} (${money(budget - b.total)} left over). Added to your cart — see the order panel.`);
  }

  if (/(paling murah|termurah|cheapest)/.test(t)) {
    const cheap = [...shop.catalog].filter(i => i.stock > 0).sort((a, b) => a.price - b.price).slice(0, 3);
    return reply("Cheapest items in stock:\n" + cheap.map(i => `• ${i.enName} — ${money(i.price)} (stock ${i.stock})`).join("\n"));
  }
  if (/(stok menipis|restock|low stock|hampir habis)/.test(t)) {
    const plan = restockPlan(shop.catalog);
    return reply(plan.length ? "⚠️ Restock needed:\n" + plan.map(p => `• ${p.name}: ${p.stock} left, order ${p.suggest}`).join("\n") : "All stock is healthy ✅");
  }
  if (/(keranjang|cart|total)/.test(t)) {
    if (!shop.cart.size) return reply("Your cart is empty. Just tell me what you need, e.g. \"add 1 rice\".");
    const lines = [...shop.cart.entries()].map(([id, q]) => { const i = shop.catalog.find(x => x.id === id); return `• ${q}× ${i.enName} — ${money(i.price * q)}`; });
    return reply(lines.join("\n") + `\nCart total: ${money(shop.subtotal())} (delivery not included)`);
  }
  if (/(kosongkan|clear|batal semua)/.test(t)) { shop.clear(); return reply("Cart cleared. Let's start again."); }

  const item = findItem(shop.catalog, t);
  if (item && /(hapus|remove|kurangi|cancel)/.test(t)) {
    shop.remove(item.id); return reply(`Done — ${item.enName} removed from your cart.`);
  }
  if (item && /(tambah|beli|ambil|pesan|order|add|buy|mau|want)/.test(t)) {
    const qty = parseQty(t);
    if (item.stock === 0) return reply(`Sorry, ${item.enName} is out of stock (habis) 🙏 Want me to find an in-stock alternative?`);
    const r = shop.add(item.id, qty);
    return reply(r.ok ? `✅ ${qty}× ${item.enName} (${money(item.price * qty)}) added to cart. Cart total now ${money(shop.subtotal())}.` : r.msg);
  }
  if (item) { // stock / price question
    return reply(item.stock > 0
      ? `${item.enName} (${item.name}): ${money(item.price)}/${item.enUnit}, stock ${item.stock} (stok ${item.stock}). Say "add ${item.keywords[0]}" to put it in your cart.`
      : `Sorry, ${item.enName} is out of stock (habis, stok 0). Last price ${money(item.price)}/${item.enUnit}.`);
  }
  if (/(checkout|bayar|pesan sekarang|order now)/.test(t))
    return reply("Ready! Enter your name in the order panel and press Checkout — cash on pickup/delivery, no online payment.");
  return reply("I can help (Saya bisa): check stock & prices (\"Do you have coffee?\"), add to cart (\"add 2 noodles\"), build a budget bundle (\"budget bundle 50k\"), quote delivery + negotiate with the courier agent (\"deliver 6 km\"), and share shop info (\"opening hours\"). Bahasa Indonesia works too.");
}
