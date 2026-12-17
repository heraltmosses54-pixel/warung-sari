import { CATALOG, money, moneyUsd, moneyRp, negotiateDelivery, restockPlan, LOW_STOCK } from "./data.js";
import { handleMessage, parseDistance } from "./agent.js";
import { productIcon } from "./icons.js";

const $ = (s) => document.querySelector(s);
const saved = JSON.parse(localStorage.getItem("warung-sari-arbiter") || "null");
let catalog = saved?.catalog || structuredClone(CATALOG);
let orders = saved?.orders || [];
let cart = new Map(saved?.cart || []);
let delivery = saved?.delivery || null; // {distanceKm, fee, eta, carrier}
let filter = "All", query = "";

const byId = (id) => catalog.find(i => i.id === id);
const subtotal = () => [...cart.entries()].reduce((s, [id, q]) => s + byId(id).price * q, 0);
const itemCount = () => [...cart.values()].reduce((a, b) => a + b, 0);
function persist() { localStorage.setItem("warung-sari-arbiter", JSON.stringify({ catalog, orders, cart: [...cart], delivery })); }

const shop = {
  get catalog() { return catalog; }, cart, subtotal,
  add(id, qty) {
    const it = byId(id), cur = cart.get(id) || 0;
    if (cur + qty > it.stock) return { ok:false, msg:`Only ${it.stock} × ${it.enName} in stock (${cur} already in your cart).` };
    cart.set(id, cur + qty); render(); return { ok:true };
  },
  remove(id) { cart.delete(id); render(); },
  clear() { cart.clear(); render(); },
};

function renderStats() {
  const revenue = orders.reduce((s, o) => s + o.total, 0);
  const low = catalog.filter(i => i.stock <= LOW_STOCK).length;
  $("#stats").innerHTML = [
    [`${catalog.length}`, "products"], [`${orders.length}`, "demo orders"],
    [money(revenue), "revenue"], [`${low}`, "low-stock alerts"],
  ].map(([v, l]) => `<div class="stat"><b>${v}</b><span>${l}</span></div>`).join("");
}
function renderCatalog() {
  const cats = ["All", ...new Set(catalog.map(i => i.category))];
  $("#chips").innerHTML = cats.map(c => `<button class="chip ${c === filter ? "on" : ""}" data-cat="${c}">${c}</button>`).join("");
  const items = catalog.filter(i => (filter === "All" || i.category === filter) &&
    (!query || (i.name + " " + i.keywords.join(" ")).toLowerCase().includes(query)));
  $("#catCount").textContent = `(${items.length})`;
  $("#grid").innerHTML = items.map(i => `<div class="card">
    <span class="em">${productIcon(i.id)}</span><b>${i.enName}</b><span class="idname">${i.name}</span>
    <span class="price">${moneyUsd(i.price)} <small>/ ${i.enUnit}</small></span><span class="rpprice">${moneyRp(i.price)}</span>
    <span class="stock ${i.stock === 0 ? "out" : i.stock <= LOW_STOCK ? "low" : ""}">${i.stock === 0 ? "Out of stock" : `Stock ${i.stock}${i.stock <= LOW_STOCK ? " · running low!" : ""}`}</span>
    <button data-add="${i.id}" ${i.stock === 0 ? "disabled" : ""}>${i.stock === 0 ? "Out of stock" : "+ Add to cart"}</button></div>`).join("")
    || `<p class="muted">No matches. Try another word.</p>`;
}
function renderCart() {
  $("#cartLines").innerHTML = cart.size ? [...cart.entries()].map(([id, q]) => {
    const i = byId(id);
    return `<div class="line"><span class="lineicon">${productIcon(i.id)}</span><span class="linename">${i.enName}</span>
      <span class="qty"><button data-dec="${id}">−</button> ${q} <button data-inc="${id}">+</button></span>
      <b>${money(i.price * q)}</b></div>`;
  }).join("") : `<p class="muted">Your cart is empty — click a product or tell the agent: “add 2 noodles”.</p>`;
  const fee = delivery?.fee ?? 0;
  $("#feeNote").textContent = delivery ? `${delivery.carrier} · ${delivery.eta}` : "0 = pickup";
  $("#totals").innerHTML = `<div><span>Subtotal</span><span>${money(subtotal())}</span></div>
    <div><span>Delivery fee</span><span>${money(fee)}</span></div>
    <div class="grand"><span>Total (cash)</span><span>${money(subtotal() + fee)}</span></div>`;
  $("#checkout").disabled = !cart.size;
}
function render() { renderStats(); renderCatalog(); renderCart(); persist(); }

function say(text, who = "bot") {
  const d = document.createElement("div"); d.className = "msg " + who; d.textContent = text;
  $("#chat").appendChild(d); $("#chat").scrollTop = 1e9;
}
function showLog(log) {
  if (!log?.length) return;
  $("#agentLog").innerHTML = log.map(l =>
    `<div class="logline ${l.from.includes("Courier") ? "courier" : ""}"><b>${l.from}</b><br>${l.text}</div>`).join("");
}
function askAgent(text) {
  say(text, "me");
  const dist = parseDistance(text);
  // Consent gate: beyond own radius, the courier agent gets distance+count only.
  if (dist !== null && dist > 3 && !askAgent.consented) {
    say(`${dist} km is beyond our own 3 km delivery radius. May I ask the courier agent? Only distance + item count are shared — never your name or address. Reply "yes" (or "boleh") to continue.`);
    askAgent.pending = text; return;
  }
  if (/^(boleh|yes|ok|setuju|lanjut)/i.test(text) && askAgent.pending) {
    askAgent.consented = true; const p = askAgent.pending; askAgent.pending = null;
    const r = handleMessage(p, shop); say(r.msg); showLog(r.log);
    if (r.delivery) { delivery = r.delivery; $("#distance").value = r.delivery.distanceKm; }
    render(); return;
  }
  const r = handleMessage(text, shop);
  say(r.msg); showLog(r.log);
  if (r.delivery) { delivery = r.delivery; $("#distance").value = r.delivery.distanceKm; }
  render();
}

document.addEventListener("click", (e) => {
  const add = e.target.dataset.add, inc = e.target.dataset.inc, dec = e.target.dataset.dec, cat = e.target.dataset.cat;
  if (add) { const r = shop.add(add, 1); if (!r.ok) say(r.msg); }
  if (inc) { const r = shop.add(inc, 1); if (!r.ok) say(r.msg); }
  if (dec) { const q = cart.get(dec) - 1; q <= 0 ? cart.delete(dec) : cart.set(dec, q); render(); }
  if (cat) { filter = cat; renderCatalog(); }
});
$("#search").addEventListener("input", (e) => { query = e.target.value.toLowerCase(); renderCatalog(); });
$("#distance").addEventListener("change", (e) => {
  const d = parseFloat(e.target.value) || 0;
  if (d === 0) { delivery = null; render(); return; }
  const deal = negotiateDelivery({ distanceKm: d, subtotal: subtotal(), itemCount: itemCount() || 1 });
  showLog(deal.log);
  delivery = deal.ok ? { distanceKm: d, fee: deal.fee, eta: deal.eta, carrier: deal.carrier } : null;
  if (!deal.ok) say("Sorry, that distance is beyond our courier partner's range (max 10 km).");
  render();
});
$("#chatForm").addEventListener("submit", (e) => {
  e.preventDefault(); const v = $("#chatInput").value.trim(); if (!v) return;
  $("#chatInput").value = ""; askAgent(v);
});
const QUICK = ["Do you have coffee?", "add 2 noodles", "budget bundle 50k", "deliver 6 km", "cheapest items", "low stock"];
$("#quick").innerHTML = QUICK.map(q => `<button>${q}</button>`).join("");
$("#quick").addEventListener("click", (e) => { if (e.target.tagName === "BUTTON") askAgent(e.target.textContent); });

$("#checkout").addEventListener("click", () => {
  const name = $("#buyer").value.trim() || "Customer";
  for (const [id, q] of cart) byId(id).stock -= q;
  const order = { id: "WS-" + String(orders.length + 1).padStart(3, "0"), name, items: itemCount(),
    total: subtotal() + (delivery?.fee ?? 0), carrier: delivery?.carrier || "Pickup", eta: delivery?.eta || "ready in 10 min" };
  orders.push(order); cart.clear();
  $("#orderDone").innerHTML = `<div class="ok">✅ <b>Order ${order.id}</b> for ${name}: ${order.items} item(s), total <b>${money(order.total)}</b> cash. ${order.carrier} · ETA ${order.eta}. Stock updated by the agent.</div>`;
  say(`Order ${order.id} confirmed, ${name}! Total ${money(order.total)} cash. ${order.carrier}, ETA ${order.eta}. Thank you 🙏`);
  delivery = null; $("#distance").value = 0; render();
});
$("#briefBtn").addEventListener("click", () => {
  const plan = restockPlan(catalog);
  const revenue = orders.reduce((s, o) => s + o.total, 0);
  $("#brief").textContent =
    `📋 Owner brief — ${new Date().toLocaleDateString("en-GB")}\n` +
    `• ${orders.length} demo order(s), revenue ${money(revenue)}.\n` +
    `• ${catalog.filter(i => i.stock > 0).length}/${catalog.length} products in stock.\n` +
    (plan.length ? `• Restock priorities:\n` + plan.map(p => `   – ${p.name}: ${p.stock} left → order ${p.suggest}`).join("\n")
                 : `• Stock is healthy — no restock needed yet.`);
});
$("#reset").addEventListener("click", () => {
  localStorage.removeItem("warung-sari-arbiter");
  catalog = structuredClone(CATALOG); orders = []; cart.clear(); delivery = null;
  $("#orderDone").innerHTML = ""; render(); say("Demo reset. Stock and orders are back to the start.");
});

render();
say("Hello! I'm the Warung Sari shop agent 🤖 I run on this device — no API key needed. Try a quick button below, or type \"budget bundle 50k\" then \"deliver 6 km\" and watch me negotiate with the courier agent. Bahasa Indonesia works too (\"paket hemat 50 ribu\").");

// ?demo=paket|consent|negotiation|brief — deterministic judge-loop states.
const demo = new URLSearchParams(location.search).get("demo");
if (demo === "paket") askAgent("budget bundle 50k");
if (demo === "consent") { askAgent("budget bundle 50k"); askAgent("deliver 6 km"); }
if (demo === "negotiation") { askAgent("budget bundle 150k"); askAgent("deliver 6 km"); askAgent("yes"); }
if (demo === "brief") { askAgent("budget bundle 50k"); $("#briefBtn").click(); }
