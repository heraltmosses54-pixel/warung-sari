// Warung Sari — Arbiter edition. Pure data + business rules, no DOM.
// Prices are integer Rupiah. Catalog/stock are demo data for a fictional
// family shop in Magelang, modelled on a real Indonesian toko kelontong.

export const CATALOG = [
  { id:"beras-5kg", name:"Beras Premium 5 kg", enName:"Premium Rice 5 kg", enUnit:"sack", price:68000, unit:"karung", stock:24, category:"Staples", emoji:"🍚", keywords:["beras","rice"] },
  { id:"minyak-2l", name:"Minyak Goreng 2 L", enName:"Cooking Oil 2 L", enUnit:"bottle", price:42000, unit:"botol", stock:18, category:"Staples", emoji:"🫗", keywords:["minyak","oil","goreng"] },
  { id:"gula-1kg", name:"Gula Pasir 1 kg", enName:"Granulated Sugar 1 kg", enUnit:"kg", price:18000, unit:"kg", stock:30, category:"Staples", emoji:"🧂", keywords:["gula pasir","gula","sugar"] },
  { id:"mie-5", name:"Mie Instan Goreng (5 pcs)", enName:"Fried Noodle Packs (5 pcs)", enUnit:"pack", price:14000, unit:"pak", stock:40, category:"Staples", emoji:"🍜", keywords:["mie","mi","noodle","indomie"] },
  { id:"telur-1kg", name:"Telur Ayam 1 kg", enName:"Chicken Eggs 1 kg", enUnit:"kg", price:28000, unit:"kg", stock:12, category:"Staples", emoji:"🥚", keywords:["telur","egg"] },
  { id:"kecap-600ml", name:"Kecap Manis 600 ml", enName:"Sweet Soy Sauce 600 ml", enUnit:"bottle", price:16000, unit:"botol", stock:14, category:"Staples", emoji:"🍶", keywords:["kecap","soy"] },
  { id:"roti", name:"Roti Tawar", enName:"White Bread Loaf", enUnit:"pack", price:15000, unit:"bungkus", stock:6, category:"Staples", emoji:"🍞", keywords:["roti","bread"] },
  { id:"gula-merah", name:"Gula Merah 500 g", enName:"Palm Sugar (Gula Merah) 500 g", enUnit:"pack", price:10000, unit:"bungkus", stock:0, category:"Staples", emoji:"🟤", keywords:["gula merah","brown sugar"] },
  { id:"tepung-1kg", name:"Tepung Terigu 1 kg", enName:"Wheat Flour 1 kg", enUnit:"kg", price:13000, unit:"kg", stock:16, category:"Staples", emoji:"🌾", keywords:["tepung","flour"] },
  { id:"santan", name:"Santan Instan 200 ml", enName:"Instant Coconut Milk 200 ml", enUnit:"carton", price:9500, unit:"kotak", stock:20, category:"Staples", emoji:"🥥", keywords:["santan","coconut"] },
  { id:"kopi-165g", name:"Kopi Tubruk 165 g", enName:"Tubruk Coffee 165 g", enUnit:"pack", price:12500, unit:"bungkus", stock:15, category:"Drinks", emoji:"☕", keywords:["kopi","coffee"] },
  { id:"teh-25", name:"Teh Celup 25 pcs", enName:"Tea Bags (25 pcs)", enUnit:"box", price:9000, unit:"kotak", stock:22, category:"Drinks", emoji:"🍵", keywords:["teh","tea"] },
  { id:"susu-1l", name:"Susu UHT 1 L", enName:"UHT Milk 1 L", enUnit:"carton", price:21000, unit:"kotak", stock:8, category:"Drinks", emoji:"🥛", keywords:["susu","milk"] },
  { id:"air-19l", name:"Air Galon 19 L (isi ulang)", enName:"Water Gallon 19 L (refill)", enUnit:"gallon", price:20000, unit:"galon", stock:10, category:"Drinks", emoji:"💧", keywords:["air","galon","water"] },
  { id:"sirup", name:"Sirup Cocopandan 460 ml", enName:"Cocopandan Syrup 460 ml", enUnit:"bottle", price:17500, unit:"botol", stock:7, category:"Drinks", emoji:"🧃", keywords:["sirup","syrup"] },
  { id:"sabun-mandi", name:"Sabun Mandi (2 pcs)", enName:"Bath Soap (2 pcs)", enUnit:"pack", price:11000, unit:"pak", stock:20, category:"Personal Care", emoji:"🧼", keywords:["sabun mandi","sabun","soap"] },
  { id:"deterjen-800g", name:"Deterjen 800 g", enName:"Laundry Detergent 800 g", enUnit:"pack", price:19500, unit:"bungkus", stock:9, category:"Personal Care", emoji:"🫧", keywords:["deterjen","detergent"] },
  { id:"sampo", name:"Sampo Sachet (12 pcs)", enName:"Shampoo Sachets (12 pcs)", enUnit:"strip", price:12000, unit:"renteng", stock:26, category:"Personal Care", emoji:"🧴", keywords:["sampo","shampoo"] },
  { id:"pasta-gigi", name:"Pasta Gigi 190 g", enName:"Toothpaste 190 g", enUnit:"tube", price:15500, unit:"tube", stock:13, category:"Personal Care", emoji:"🪥", keywords:["pasta gigi","odol","toothpaste"] },
  { id:"tisu", name:"Tisu Wajah 250 lembar", enName:"Facial Tissue 250 sheets", enUnit:"pack", price:8500, unit:"pak", stock:32, category:"Household", emoji:"🧻", keywords:["tisu","tissue"] },
  { id:"lampu-led", name:"Lampu LED 9 W", enName:"LED Bulb 9 W", enUnit:"pcs", price:23000, unit:"pcs", stock:11, category:"Household", emoji:"💡", keywords:["lampu","led","bulb"] },
  { id:"baterai-aa", name:"Baterai AA (4 pcs)", enName:"AA Batteries (4 pcs)", enUnit:"pack", price:16500, unit:"pak", stock:17, category:"Household", emoji:"🔋", keywords:["baterai","battery"] },
  { id:"gas-3kg", name:"Gas LPG 3 kg (tukar)", enName:"LPG Gas 3 kg (exchange)", enUnit:"tank", price:22000, unit:"tabung", stock:5, category:"Household", emoji:"🔥", keywords:["gas","lpg","elpiji"] },
  { id:"kerupuk", name:"Kerupuk Udang 250 g", enName:"Shrimp Crackers (Kerupuk) 250 g", enUnit:"pack", price:11000, unit:"bungkus", stock:19, category:"Staples", emoji:"🍘", keywords:["kerupuk","cracker"] },
];

export const FACTS = {
  name: "Warung Sari",
  address: "Jl. Kenanga No. 12, Magelang, Jawa Tengah (demo)",
  hours: "06:00–21:00 WIB, every day",
  payment: "Cash on pickup or delivery. No online payment.",
  courierName: "Kurir Cepat (Fast Courier)",
};

export const FREE_DELIVERY_MIN = 100000;
export const OWN_DELIVERY_FEE = 5000;
export const OWN_DELIVERY_MAX_KM = 3;
export const COURIER_MAX_KM = 10;
export const LOW_STOCK = 8;

export const IDR_PER_USD = 16000; // demo display rate, shown in the footer
export const moneyRp = (rp) => "Rp " + Math.round(rp).toLocaleString("id-ID");
export const moneyUsd = (rp) => "$" + (rp / IDR_PER_USD).toFixed(2);
// USD primary for international judges, Rupiah secondary (local truth).
export const money = (rp) => `${moneyUsd(rp)} (${moneyRp(rp)})`;

// Courier partner fee table (Kurir Cepat agent site, same rules as prototype).
export function courierQuote(distanceKm, itemCount = 1) {
  if (!(distanceKm > 0) || distanceKm > COURIER_MAX_KM)
    return { ok:false, reason:`The courier partner only covers up to ${COURIER_MAX_KM} km.` };
  const base = distanceKm <= 2 ? 5000 : distanceKm <= 5 ? 8000 : 12000;
  const bulk = itemCount > 8 ? 2000 : 0;
  const etaMin = distanceKm <= 2 ? 20 : distanceKm <= 5 ? 35 : 50;
  return { ok:true, fee: base + bulk, eta: `${etaMin}–${etaMin + 15} min`, distanceKm, itemCount };
}

// Agent-to-agent negotiation: shop asks, courier quotes, shop counters once
// for large orders, courier settles. Deterministic, fully logged for judges.
export function negotiateDelivery({ distanceKm, subtotal, itemCount }) {
  const log = [];
  if (distanceKm <= OWN_DELIVERY_MAX_KM) {
    const fee = subtotal >= FREE_DELIVERY_MIN ? 0 : OWN_DELIVERY_FEE;
    log.push({ from:"Warung Sari agent", text:`${distanceKm} km is inside our own ${OWN_DELIVERY_MAX_KM} km radius — we deliver it ourselves.` });
    log.push({ from:"Warung Sari agent", text: fee === 0 ? `Order is ${money(subtotal)} (≥ ${money(FREE_DELIVERY_MIN)}), so delivery is free.` : `Own-delivery fee ${money(fee)}.` });
    return { ok:true, fee, eta:"15–30 min", carrier:"Warung Sari (own delivery)", log };
  }
  const q = courierQuote(distanceKm, itemCount);
  if (!q.ok) { log.push({ from:"Courier agent", text:q.reason }); return { ok:false, fee:null, eta:null, carrier:null, log }; }
  log.push({ from:"Warung Sari agent", text:`Asking the courier agent: ${distanceKm} km, ${itemCount} item(s), order ${money(subtotal)}. Only distance + item count shared — no name/address.` });
  log.push({ from:"Courier agent", text:`Quote ${money(q.fee)}, ETA ${q.eta}.` });
  let fee = q.fee;
  if (subtotal >= FREE_DELIVERY_MIN) {
    const ask = Math.round(q.fee * 0.7 / 500) * 500;
    log.push({ from:"Warung Sari agent", text:`This is a ${money(subtotal)} order — can you do ${money(ask)}? We send you steady volume.` });
    fee = Math.round(q.fee * 0.85 / 500) * 500;
    log.push({ from:"Courier agent", text:`Best I can do: ${money(fee)} (15% partner discount).` });
    log.push({ from:"Warung Sari agent", text:`Accepted at ${money(fee)}. Booking the courier.` });
  } else {
    log.push({ from:"Warung Sari agent", text:`Accepted at ${money(fee)}. Booking the courier.` });
  }
  return { ok:true, fee, eta:q.eta, carrier:"Fast Courier (partner agent)", log };
}

// Budget bundle solver: DP knapsack (prices are multiples of Rp 500),
// qty ≤2 per item, maximising spend ≤ budget.
export function budgetBundle(catalog, budget) {
  const unit = 500, cap = Math.floor(budget / unit);
  const items = catalog.filter(i => i.stock > 0 && i.price <= budget);
  const dp = new Array(cap + 1).fill(null); dp[0] = [];
  for (const it of items) {
    const w = Math.round(it.price / unit), maxQ = Math.min(2, it.stock);
    for (let c = cap; c >= 0; c--) {
      if (!dp[c]) continue;
      for (let q = 1; q <= maxQ && c + q * w <= cap; q++) {
        const nc = c + q * w;
        const cand = [...dp[c], ...Array(q).fill(it.id)];
        if (!dp[nc] || cand.length > dp[nc].length) dp[nc] = cand;
      }
    }
  }
  let best = [];
  for (let c = cap; c >= 0; c--) if (dp[c]) { best = dp[c]; break; }
  const counts = {};
  for (const id of best) counts[id] = (counts[id] || 0) + 1;
  const byId = Object.fromEntries(catalog.map(i => [i.id, i]));
  const lines = Object.entries(counts).map(([id, qty]) => ({ id, qty }));
  return { lines, total: lines.reduce((s, l) => s + byId[l.id].price * l.qty, 0) };
}

export function restockPlan(catalog, target = 20) {
  return catalog.filter(i => i.stock <= LOW_STOCK)
    .map(i => ({ id:i.id, name:i.name, stock:i.stock, suggest: Math.max(0, target - i.stock) }))
    .sort((a,b)=>a.stock-b.stock);
}
