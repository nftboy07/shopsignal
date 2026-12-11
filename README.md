# ShopSignal — kirana demand & price-shock desk

**Rack It Up 2026 · Team Crypto Relic (solo) · Theme: Local Business & Commerce**

A kirana/local-shop owner picks an item, enters stock on hand, daily footfall
and locality type — ShopSignal returns a 7-day demand forecast, reorder
quantity + date, a transparent price-shock risk score with named evidence
signals, a margin-guard selling price, and a WhatsApp-ready alert to copy.

## Run
```bash
node server.js        # PORT env optional, default 4180; Node >= 18, zero dependencies
node test.mjs         # engine smoke tests
```
Open http://localhost:4180/ — no login, no install step.

## How it works
- `server.js` — zero-dependency Node HTTP server + forecast engine.
  Demand = base demand × footfall scale × locality factor × weekday
  seasonality × price-elasticity dampener. Shock score (0–100) = wholesale
  7-day trend + 30-day volatility (CV) + 3-day momentum, each signal shown
  with its points — no black box. Reorder cover is capped by perishability.
- `public/` — static frontend, relative paths only (works behind a path mount).
- API: `GET /health`, `GET /api/catalog`, `POST /api/forecast`.

## Honest limits
Catalogue prices/demand are **seeded demo data** (deterministic, in-repo,
labelled in the UI). The engine is real and feed-agnostic: point it at a live
mandi/wholesale feed and the same flow runs on real numbers. No accounts,
payments, or POS — deliberately out of scope for the 48h build.

## Links
- Live demo: https://oracle-redroid.tailad100f.ts.net:10000/rack/ (verify logged-out)
- Demo video / deck: see DEMO-SCRIPT.md / DECK.md (submission assets)
