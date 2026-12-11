# ShopSignal — Demo Video Script (≤3 minutes)

Team: Crypto Relic (solo) · Theme: Local Business & Commerce · Rack It Up 2026
Deadline: 13 Dec 2026, 18:00 IST (safety submit 17:00 IST)

**Honesty rules for the take:** seeded data is named on camera and the on-screen
seeded-data label stays visible. No invented users, revenue, or impact numbers.
If a feature isn't in the deployed build, cut its line — don't narrate it anyway.

**Before recording:**
- Open the live demo URL in a clean/private window, logged out, and confirm it loads:
  https://oracle-redroid.tailad100f.ts.net:10000/rack/
  *(verify immediately before recording; if the path changed, update this script and DECK.md)*
- Zoom browser to ~125% so text is readable at 720p. Close other tabs/notifications.
- Do one full dry run with the exact inputs below; the seeded data is deterministic,
  so the recorded outputs must match the dry run. If they don't, re-check inputs.
- Record screen + voice; keep the cursor slow and deliberate. Target 2:45–2:55 total.

**Exact inputs for the reliable take** *(confirm these item names/labels match the
final build; if the catalogue differs, pick the equivalent staple and update here):*
- Item: a staple with a visible price-shock signal in the seeded data
  (e.g. cooking oil / mustard oil — whichever the build seeds with elevated risk,
  so the evidence panel has something to show).
- Current stock: a low-but-nonzero number that triggers a near-term reorder
  (e.g. `18` units).
- Daily footfall: a mid-range value (e.g. `120`).
- Locality type: the middle/default option (e.g. residential neighbourhood).
- Second pass (only if time): change **one** input (footfall up) to show the
  forecast/reorder move — proves it's computed, not canned.

---

## Script with timestamps

### 0:00–0:20 — Problem

*On screen: title/landing of the live demo, seeded-data label visible.*

> "A kirana shopkeeper decides what to reorder from memory. Stock out of a staple,
> and the customer walks. Overstock, and cash sits on the shelf. And when wholesale
> prices jump, they find out at the counter — after the margin is gone.
> I'm Crypto Relic, solo, theme Local Business and Commerce. This is ShopSignal."

*Click: nothing yet — let the landing and the seeded-data label be seen.*

### 0:20–1:20 — Live core flow

*On screen: the input form. Fill it live, in this order.*

> "Three inputs — that's all it asks for. I pick an item…" *(select the staple item)*
> "…enter current stock…" *(type the stock value, e.g. 18)*
> "…daily footfall…" *(type e.g. 120)*
> "…and locality type." *(select residential neighbourhood)*
> "Run it." *(click the run/analyse button; pause ~2s on the result)*

> "First: a 7-day demand forecast for this item in this shop. Then the reorder plan —
> how much to order, and the date to order by, given the stock I entered.
> No sign-up, no POS history needed — it works with what a shopkeeper actually knows."

*Cursor: trace forecast → reorder quantity → reorder date as each is named.
Do not scroll past outputs before naming them.*

### 1:20–2:10 — Wow output + evidence

*On screen: price-shock panel. Slow down — this is the centrepiece.*

> "Here's the part that matters most: price-shock risk. ShopSignal scores how likely
> this item's wholesale price is to jump — and it shows its evidence, not just a
> number." *(hover/point at each evidence item as named)*
> "These are the signals that fired, and how strongly. If the shock lands, this is
> the margin-guard price — the shelf price that protects the shop's margin.
> And everything collapses into one WhatsApp-ready alert…" *(click copy on the alert;
> briefly show the copied text / paste it into a blank note if time)*
> "…ready to send to staff or a supplier. One minute, one message."

*Optional, only if ahead of time (≤10s):* bump footfall, re-run, point at the changed
forecast/reorder: "Change one input and the whole desk recomputes — it's a model,
not a screenshot."

### 2:10–2:40 — Depth + honest limits

*On screen: result view, seeded-data label in frame.*

> "Under the hood: a zero-dependency Node service — forecast model, reorder logic,
> shock scoring with evidence generated from the same computation, so the score and
> its explanation can't drift apart. And to be straight with you: the catalogue and
> price signals in this demo are seeded, and labelled as seeded on screen.
> No users or revenue claimed. The architecture is built to swap those series for
> real mandi and distributor feeds without changing the flow."

### 2:40–3:00 — Links / close

*On screen: final frame with demo URL (and repo/video links if ready).*

> "ShopSignal is live at the link on screen — run the same three inputs yourself.
> A shopkeeper doesn't need a dashboard; they need tomorrow's answer, today, in one
> message. Thanks for watching — Crypto Relic, Local Business and Commerce."

*Hold the link frame ≥3 seconds before ending the recording.*

---

## Fallback if the live link fails

1. **First:** retry once in a fresh private window (rules out cache/session issues);
   check the health endpoint / local run (`node server.js`, open localhost) to confirm
   whether it's the deploy or the app.
2. **If the public link is down but the app runs locally:** record the identical script
   against the local instance. Say so plainly in the video description / submission
   notes ("recorded against a local run; public link being restored") — never present
   a local recording as the live site.
3. **If the app won't run at all:** record over the deck (DECK.md slides 4–8) with the
   same narration, clearly labelled as a walkthrough, and prioritise restoring the
   deploy over re-recording — deployed demo is 30% of judging.
4. **Never** fake outputs, edit numbers in post, or hide the seeded-data label to
   make the demo look more real than it is.
5. After any fallback recording, re-verify the public URL logged-out before the
   13 Dec 17:00 IST safety submit, and update DECK.md slide 10 + this script if the
   URL changed.
