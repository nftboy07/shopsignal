# Rack It Up 2026 — Problem capture & scope lock

**Captured:** 11 Dec 2026, kickoff hour (18:00 IST window); verbatim capture
completed 11 Dec 2026 ~18:36 IST (recovery lane)
**Team:** Crypto Relic (solo) · **Platform:** Unstop
**Event:** Fri 11 Dec 2026 18:00 IST → Sun 13 Dec 2026 18:00 IST · **Safety submit:** 13 Dec 17:00 IST

## Verbatim capture (official Unstop page, AMP version crawled 11 Dec 2026 13:06 UTC = 18:36 IST)
Source: https://unstop.com/hackathons/rack-it-up-2026-48-hour-online-hackathon-by-rackem-karma-enterprises-1777639/amp
(event page: https://unstop.com/hackathons/rack-it-up-2026-48-hour-online-hackathon-by-rackem-karma-enterprises-1777639)

> **Rack It Up 2026** is a free, online 48-hour hackathon by **Rack'Em**, the
> cloud hosting venture of **Karma Enterprises**, a student-founded company
> from Bengaluru.
>
> Most hackathons end with slides and a demo video. Rack It Up asks for more:
> build something real in a weekend, **deploy it, and have it live on the
> internet** by the final whistle.

**Themes (verbatim):**
> 1. AI for Everyday India
> 2. Student Life & Learning
> 3. Local Business & Commerce
> 4. Developer Tools & Infra
> 5. Open Innovation (build anything)
> 6. Sponsor problem statements (announced before the hackathon)

**Sponsor problem statements:** NO individual sponsor statement wording is
published on the event page as of this capture — only "Solve real problem
statements from industry sponsors (announced 2–5 Dec)" and theme 6 above.
No sponsor-track statement to mismatch against; ShopSignal sits squarely
under theme 3, **Local Business & Commerce**. (If statements were shared
only via the WhatsApp community/email, they are not on the public page.)

**Round 2: The Hack (verbatim):**
> **Round 2: The Hack** (11 Dec 6 PM – 13 Dec 6 PM IST, online)
>
> Build and deploy your project. Submit on Unstop before the deadline:
> - a live, deployed link (any hosting is fine)
> - public code repository
> - a demo video of up to 3 minutes

Note: NO presentation/deck is listed in the Round 2 deliverables on the
current page, and no official deck-template link appears anywhere on it.
(Deck remains prepared as insurance; Presentation is still 20% of judging.)

**Judging criteria (verbatim):**
> - Working, deployed demo: 30%
> - Impact: 25%
> - Technical depth: 25%
> - Presentation: 20%

**Rules (verbatim):**
> 1. All code must be written during the hackathon. Open-source libraries,
>    frameworks, APIs and AI tools are allowed; pre-built projects are not.
> 2. Your project must be live at a working link at submission. Any hosting
>    provider is allowed.
> 3. Teams keep full ownership (IP) of what they build. Sponsors may contact
>    teams about licensing or hiring.
> 4. One submission per team. Each person can be in only one team.
> 5. Registrations and submissions happen only on Unstop.
> 6. Be respectful. Harassment, plagiarism or cheating leads to
>    disqualification.
> 7. Judges' decisions are final.

**Eligibility (verbatim):** "Open to all developers and students across
India. Teams of 1–4 members. Cross-college and cross-city teams are welcome."

**Prizes (verbatim, amounts as published):**
> - **Perks worth $2,050+ for every participant** ($1,250 Adaption credits +
>   $800 Fueler Digital Bundle). Winners get perks worth $2,150+ per member,
>   and the Best Use of Adaption team $3,050+ per member.
> - **Cash prizes** for the Winner and 2nd place teams, and the best team in
>   each sponsor track. Amounts are revealed between 2 and 5 Dec.
> - **Best Use of Adaption:** $1,000 in Adaption credits, Builder access and
>   Adaption goodies for each member of the team that makes the best use of
>   Adaption, judged by Adaption from the final submissions.
> - **Fueler:** $100 Fueler Premium for each member of the winning team, plus
>   the $800 Fueler Digital Bundle for every participant.
> - **.xyz domains:** free first-year .xyz domains for the top 50 teams
> - **Certificates:** every team that submits a project gets a certificate of
>   participation, and winners get winner certificates, all issued on Unstop.

Plus (Why join section): "OxCode is our Official Coding Partner: the Best
Build with OxCode track wins INR 3,000 cash, 2 months of OxCode Pro and
internship opportunities (commit your code with the OxCode agent to
qualify)." Cash amounts for Winner/2nd/sponsor tracks are STILL not stated
on the page ("revealed between 2 and 5 Dec" text unchanged past that window).

**Dates (verbatim):** Registrations 30 Oct–8 Dec 7 PM IST · Hackathon Fri
11 Dec 6 PM IST–Sun 13 Dec 2026 6 PM IST · Shortlisting 14–15 Dec ·
Semi-finalists (top 10 per theme) Wed 16 Dec 10 AM IST · Refined submissions
Thu 17 Dec 10 PM IST · Finalists (top 5 per theme) Fri 18 Dec 8 PM IST ·
Demo Day and results Sun 20 Dec 2026, winners by 9 PM IST.

## Angle chosen (PREP ranked list #1)
**Theme: Local Business & Commerce — "ShopSignal"**
Kirana/local-shop demand + price-shock desk. One core flow:
shopkeeper picks an item → enters current stock, daily footfall, locality
type → gets a 7-day demand forecast, reorder quantity + date, a price-shock
risk score with evidence signals, a margin-guard selling price, and a
WhatsApp-ready alert text to copy.

Why: solo 48h, small sharp fully-working product beats broad half-built;
impact story is immediate (stockouts + price shocks are daily kirana pain);
demo moment is visual (forecast chart + shock score); seeded demo data makes
the flow work end-to-end with zero external API dependency.

## Must-haves (one core flow)
1. Item catalogue (seeded, labelled demo data) with wholesale price series.
2. Forecast engine: 7-day demand from base demand × footfall × locality ×
   weekday seasonality × trend; reorder qty/date from stock on hand.
3. Price-shock risk score (0–100) with named evidence signals, not a black box.
4. Margin-guard price suggestion.
5. Copyable WhatsApp-ready alert/summary text.
6. Live deployed link that opens logged-out; relative paths (path-mount safe).

## NOT building (visible list)
- No real wholesale/mandi API integration (seeded series, honestly labelled).
- No accounts/login, no payments, no POS/billing, no inventory CRUD suite.
- No Hindi UI promise (English UI; ₹ formatting only).
- No mobile app; responsive web only.
- No multi-shop/multi-user anything.

## Data story
Seeded demo data (deterministic, in-repo): 10 staple items with 30-day
wholesale price series + base demand parameters. Labelled in UI and README
as demo data; engine is real and would accept a live feed unchanged.

## 3-line demo script
1. "A kirana owner guesses reorders and eats price shocks — ShopSignal turns
   stock + footfall into a 7-day forecast in seconds."
2. Pick onions, enter stock/footfall → forecast chart, reorder date, shock
   score with evidence, margin-guard price.
3. Copy the WhatsApp alert; honest close: seeded data today, engine ready
   for a live mandi feed.

## Build plan to safety submit
- 11 Dec evening: core flow end-to-end + deployed hello/core on Oracle
  path-mount `/rack/` under DoubleCheck's Funnel port 10000.
- 12 Dec 09:00 core complete; 14:00 live link + README; 20:00 feature freeze.
- 13 Dec 09:00 polish; 12:00 deck; 14:00–15:30 demo video; 15:30 form filled,
  every link checked logged-out; **17:00 safety submit**; 18:00 hard deadline.
- Public GitHub repo flip: **Aflah's explicit go only — requested, not flipped.**
