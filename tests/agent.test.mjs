import { test } from "node:test";
import assert from "node:assert/strict";
import { CATALOG, courierQuote, negotiateDelivery, budgetBundle, restockPlan } from "../js/data.js";
import { handleMessage, findItem, parseBudget, parseDistance } from "../js/agent.js";

function freshShop() {
  const catalog = structuredClone(CATALOG), cart = new Map();
  return { catalog, cart,
    subtotal: () => [...cart.entries()].reduce((s,[id,q]) => s + catalog.find(i=>i.id===id).price*q, 0),
    add(id,q){ const it=catalog.find(i=>i.id===id), cur=cart.get(id)||0;
      if (cur+q>it.stock) return {ok:false,msg:"stok kurang"}; cart.set(id,cur+q); return {ok:true}; },
    remove(id){cart.delete(id)}, clear(){cart.clear()} };
}
test("catalog: 24 items, one honestly out of stock", () => {
  assert.equal(CATALOG.length, 24);
  assert.equal(CATALOG.filter(i=>i.stock===0).length, 1);
});
test("findItem prefers longest keyword (gula merah ≠ gula pasir)", () => {
  assert.equal(findItem(CATALOG, "ada gula merah?").id, "gula-merah");
  assert.equal(findItem(CATALOG, "harga gula?").id, "gula-1kg");
  assert.equal(findItem(CATALOG, "do you have coffee").id, "kopi-165g");
});
test("agent adds with qty words and refuses out-of-stock honestly", () => {
  const s = freshShop();
  assert.match(handleMessage("tambah dua mie", s).msg, /2× Fried Noodle Packs/);
  assert.equal(s.cart.get("mie-5"), 2);
  assert.match(handleMessage("beli gula merah", s).msg, /habis/);
  assert.equal(s.cart.has("gula-merah"), false);
});
test("agent stock/price answer is grounded in catalog", () => {
  const s = freshShop();
  assert.match(handleMessage("ada kopi?", s).msg, /Rp 12\.500.*stok 15/);
});
test("budget bundle respects budget and fills cart", () => {
  const s = freshShop();
  const r = handleMessage("paket hemat 50 ribu", s);
  assert.ok(s.subtotal() <= 50000 && s.subtotal() > 40000, `subtotal ${s.subtotal()}`);
  assert.match(r.msg, /Budget bundle/);
  const b = budgetBundle(CATALOG, 100000);
  assert.ok(b.total <= 100000 && b.total > 90000);
});
test("parseBudget / parseDistance", () => {
  assert.equal(parseBudget("paket 75rb"), 75000);
  assert.equal(parseBudget("budget rp 120000"), 120000);
  assert.equal(parseDistance("antar 6,5 km"), 6.5);
});
test("courier quote tiers + refusal beyond 10km", () => {
  assert.equal(courierQuote(1.5).fee, 5000);
  assert.equal(courierQuote(4).fee, 8000);
  assert.equal(courierQuote(9).fee, 12000);
  assert.equal(courierQuote(11).ok, false);
});
test("negotiation: own radius free ≥100k; partner discount for big orders", () => {
  assert.equal(negotiateDelivery({distanceKm:2, subtotal:120000, itemCount:3}).fee, 0);
  assert.equal(negotiateDelivery({distanceKm:2, subtotal:50000, itemCount:3}).fee, 5000);
  const deal = negotiateDelivery({distanceKm:6, subtotal:150000, itemCount:4});
  assert.ok(deal.fee < 12000 && deal.log.length >= 4);
  assert.match(deal.log[0].text, /no name\/address/);
  assert.equal(negotiateDelivery({distanceKm:12, subtotal:50000, itemCount:1}).ok, false);
});
test("agent delivery reply carries negotiation log", () => {
  const s = freshShop(); handleMessage("tambah 1 beras", s);
  const r = handleMessage("antar 6 km", s);
  assert.ok(r.delivery && r.log.length >= 3);
});
test("restock plan flags low stock incl. out-of-stock first", () => {
  const plan = restockPlan(CATALOG);
  assert.equal(plan[0].stock, 0);
  assert.ok(plan.every(p => p.suggest > 0));
});
test("unknown input gets capability help, never invented facts", () => {
  assert.match(handleMessage("asdfgh", freshShop()).msg, /Saya bisa/);
});
