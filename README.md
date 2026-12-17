# Warung Sari — The Agentified Family Shop

**Arbiter Hacks V1 · General Track**

An AI agent runs an Indonesian family shop (*toko kelontong*) end-to-end —
answering stock/price questions in Bahasa Indonesia or English, building
carts, solving budget bundles, taking cash-on-delivery orders, watching
low stock for the owner, and **negotiating delivery with a partner courier
agent** (Kurir Cepat) when an order goes beyond the shop's own 3 km radius.

**No API key. No sign-up. No network calls.** The agent runs entirely
on-device (deterministic intent parser + guarded shop operations), so a
judge can run the full loop in 30 seconds: click **“paket hemat 50 ribu”**,
then **“antar 6 km”**, approve the consent prompt (“boleh”), and watch the
two agents negotiate in the log panel.

## Why this exists
Indonesia has ~64M MSMEs; most family shops are offline, run on memory and
a notebook. Warung Sari is modelled on a real family shop in Magelang.
The product is not the storefront — it is the *agent that operates the
shop*: grounded in live stock (it refuses out-of-stock items honestly),
never inventing prices, and sharing only distance + item count with the
courier agent (never names or addresses).

## Try it
Open `index.html` via any static server:
```sh
python3 -m http.server 8000   # then http://localhost:8000
```
Sample prompts: `ada kopi?` · `tambah dua mie` · `paket hemat 50 ribu` ·
`antar 6 km` · `yang paling murah` · `stok menipis`

## What's inside
| File | Role |
|---|---|
| `js/data.js` | 24-item catalog, courier fee tiers, agent-to-agent negotiation, DP-knapsack budget bundle, restock planner (pure, no DOM) |
| `js/agent.js` | Bahasa/English intent parser; every fact comes from shop operations, never from a model |
| `js/app.js` | Storefront, cart, checkout (stock decrements), owner brief, consent gate, agent log |
| `tests/agent.test.mjs` | 11 tests: grounding, honest refusal, bundle ≤ budget, negotiation discount, privacy line |

```sh
node --test tests/agent.test.mjs   # 11/11
```

## Honest limits
Demo data (fictional shop, cash only, orders stored in your browser).
The on-device agent covers shop intents, not open-ended chat; an optional
BYOK LLM layer from the sister prototype (Open Agentic Web build, 28/28
tests: manifest/runtime/peer bridge) can sit on top of the same guarded
operations. Courier is a partner-agent simulation with the same fee rules
as the standalone Kurir Cepat site.

## Next
WhatsApp ordering channel, supplier (grosir) restock agent, QRIS payment,
and a copy-this-template guide for other warung families.

## Screenshots
![Home](screenshots/01-home.png)
![Budget bundle](screenshots/02-budget-bundle.png)
![Consent](screenshots/03-consent.png)
![Agent-to-agent negotiation log](screenshots/04-negotiation-log.png)
![Owner brief](screenshots/05-owner-brief.png)

Prices are shown in USD first with Rupiah secondary (demo rate Rp16,000 = $1).
Product names are English first, Indonesian secondary.
