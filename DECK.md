# ShopSignal — Rack It Up 2026 Deck (10 slides)

> Team: **Crypto Relic** (solo) · Theme: **Local Business & Commerce**
> Event: Rack It Up 2026 · Deadline 13 Dec 2026, 18:00 IST (safety submit 17:00 IST)
> Judging: deployed demo 30% · impact 25% · technical depth 25% · presentation 20%
>
> **Template note:** official deck template source is **UNVERIFIED** — no confirmed official
> template link was captured at kickoff. This deck follows a standard 10-slide structure;
> re-skin into the official template if/when one is confirmed on the Unstop page.
> **Honesty note:** all demo data is seeded and labelled as such in the product.
> No users, revenue, or traction are claimed anywhere in this deck.

---

## Slide 1 — Title

**ShopSignal**
*Know what to reorder, when — and what price shock is coming.*

- Team: Crypto Relic (solo)
- Theme: Local Business & Commerce
- One line: a demand + price-shock desk for kirana and local shops — pick an item,
  enter stock, daily footfall and locality type, and get a 7-day forecast, a reorder
  plan, a price-shock risk score with evidence, a margin-guard price, and a
  WhatsApp-ready alert.
- Live demo link on final slide (verify URL before submitting).

*Speaker note (10s):* "I'm Crypto Relic, solo. ShopSignal helps a local shopkeeper
answer three questions every morning: what will sell, when do I reorder, and is a
price shock about to eat my margin?"

## Slide 2 — Problem

A kirana shopkeeper runs inventory on memory and gut feel.

- **Stockouts:** fast-moving staples run out mid-week; the customer walks to the next shop.
- **Overstock:** slow items tie up cash on the shelf — cash a small shop cannot spare.
- **Price shocks:** wholesale prices for staples (oils, pulses, onions, sugar…) can jump
  suddenly. The shopkeeper finds out at the mandi/distributor counter — after margins
  are already squeezed.
- Existing tools are built for chains and e-commerce: heavy POS suites, dashboards that
  assume clean digital sales history a kirana simply does not have.

*Speaker note:* The problem is not a lack of data science — it's that the tools assume
data and workflows a small shop doesn't have.

## Slide 3 — Who it hurts / Impact

- **Who:** independent kirana / local convenience shops — thin margins, daily cash
  rotation, no analyst, no POS history.
- **What it costs them (qualitative, no invented numbers):**
  - a stockout on a daily staple loses not just that sale but the basket and the habit;
  - dead stock is working capital frozen on a shelf;
  - an unanticipated wholesale price jump forces a choice between raising shelf price
    (losing customers) and absorbing the hit (losing margin).
- **Impact if it works:** fewer stockouts, less cash locked in slow stock, earlier
  warning to buy ahead or reprice — decisions made in under a minute, in a format
  (WhatsApp text) the shopkeeper already uses.
- We do **not** claim measured impact yet: no pilot users, no revenue. Impact here is
  the size and pain of the problem, not traction.

## Slide 4 — Solution: the screenshot moment

*[Full-slide screenshot of the ShopSignal result view — capture from the live demo,
seeded-data banner visible.]*

One screen, five answers for one item:

1. **7-day demand forecast** — expected units per day for the coming week.
2. **Reorder quantity + date** — how much to order, and by when, given current stock.
3. **Price-shock risk score with evidence** — not just a number: the signals behind it.
4. **Margin-guard price** — the shelf price that protects margin if the shock lands.
5. **WhatsApp-ready alert text** — copy, paste, send to staff/supplier/customers.

*Speaker note:* "Everything on this screen came from three inputs. Let me show you."

## Slide 5 — Live demo in 3 steps

1. **Pick an item** (e.g. a staple cooking oil) from the catalogue.
2. **Enter three things:** current stock, daily footfall, locality type.
3. **Read the desk:** forecast → reorder plan → shock risk + evidence →
   margin-guard price → copy the WhatsApp alert.

- No sign-up, no POS integration, no sales-history upload needed to get value.
- Works as a deployed web demo — judges can run the same flow themselves.
- Demo data is seeded and labelled on-screen (see slide 8).

## Slide 6 — How it works

```
Item + stock + footfall + locality type
        │
        ▼
Demand model ── base rate per item × footfall scaling × locality factor
        │        × day-of-week pattern → 7-day forecast
        ▼
Reorder logic ─ forecast vs. stock on hand → reorder qty + order-by date
        │
        ▼
Price-shock engine ─ seeded wholesale-price signal series per item →
        │              risk score + the evidence (which signals fired, how strongly)
        ▼
Margin guard ─ current margin + shock scenario → protective shelf price
        │
        ▼
WhatsApp alert ─ all of the above rendered as one copy-paste message
```

- Every output shows its reasoning inputs — a shopkeeper can sanity-check it against
  what they know about their own shop.
- Designed for the data a shopkeeper actually has today (stock count, footfall sense,
  locality), not the data we wish they had.

## Slide 7 — Technical depth

- **Full-stack, zero-dependency Node.js** (built-in `http` only — no install step,
  runs anywhere Node runs; deliberately avoids Node 20+-only APIs for portability).
- **JSON API + static frontend**, relative paths throughout so it deploys behind a
  path mount; health endpoint for uptime checks.
- **Forecast model:** item base demand scaled by footfall and locality type, with
  day-of-week seasonality over a 7-day horizon.
- **Shock scoring:** signal series per item scored into a risk band, with an evidence
  list generated from the same computation (score and explanation can't drift apart).
- **Deterministic seeded data:** the demo is reproducible — same inputs, same outputs,
  so judges see exactly what the video shows.
- **Deployed, not just local:** public link on the final slide; demo is the product
  surface, not a mockup.

*(Adjust any bullet that doesn't match the final build before submitting — do not
present a feature that isn't in the deployed demo.)*

## Slide 8 — What's real vs. seeded (honest)

| Real | Seeded / not yet real |
|---|---|
| The full core flow, end to end, deployed | Item catalogue and base demand rates |
| Forecast, reorder, shock-score, margin-guard and alert computations | Wholesale price-signal series behind the shock score |
| Evidence generation tied to the actual score | Locality/footfall calibration factors |
| WhatsApp-ready alert rendering | Any live mandi/distributor price feed |
| | Users, pilots, revenue — **none claimed** |

- Seeded data is labelled in the product UI, not hidden.
- The architecture is built so seeded series can be swapped for real feeds
  (mandi prices, distributor lists, shop's own sales) without changing the flow.

*Speaker note:* "I'd rather show you exactly where the demo ends and the product
begins than pretend otherwise."

## Slide 9 — Roadmap

1. **Real price feeds:** mandi / wholesale price series replacing seeded signals —
   the single biggest upgrade to the shock score.
2. **Shop's own history:** optional daily sales entry (or WhatsApp-based logging) to
   personalise the forecast per shop.
3. **Multi-item basket view:** whole-shop reorder list in one pass, grouped by supplier.
4. **WhatsApp-native delivery:** scheduled morning alert instead of copy-paste.
5. **Local-language UI** and voice input for stock counts.
6. **Pilot:** a small set of real shops, measured on stockouts and dead stock —
   only then claim impact numbers.

## Slide 10 — Links + ask

- **Live demo:** https://oracle-redroid.tailad100f.ts.net:10000/rack/
  *(verify this URL loads logged-out immediately before submitting; replace if the
  deploy path changed)*
- **Code:** GitHub repo link — *[fill in; public flip only on the owner's explicit go]*
- **Demo video:** *[fill in ≤3-min video link]*
- **Team:** Crypto Relic (solo) · Theme: Local Business & Commerce

**The ask:** judge ShopSignal on the working flow — three inputs, five answers,
honest about its data. The next step we want is a real price feed and five pilot
shops; everything in the architecture is already shaped for that swap.

*Closing line:* "A kirana shopkeeper doesn't need a dashboard. They need tomorrow's
answer, today, in one message. That's ShopSignal."
