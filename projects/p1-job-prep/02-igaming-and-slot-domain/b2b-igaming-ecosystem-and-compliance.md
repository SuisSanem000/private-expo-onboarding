# B2B iGaming Ecosystem & Compliance

How **B2B slot games** reach players, key slot math vocabulary, and regulatory UI rules you must build into every title. Back to [`README.md`](../README.md).

## Table of Contents

- [1. The B2B Delivery Chain](#1-the-b2b-delivery-chain)
- [2. Slot Math Terms Every Front-End Dev Must Know](#2-slot-math-terms-every-front-end-dev-must-know)
- [3. Jurisdictional & Regulatory UI Rules](#3-jurisdictional--regulatory-ui-rules)
- [4. Currency, Locale & Launch Parameters](#4-currency-locale--launch-parameters)
- [Glossary](#glossary)

---

## 1. The B2B Delivery Chain

```text
EXCO Game Studio (Front End + RGS)
        │
        ▼  (API + Game Launch URL)
Aggregator / Casino Operator Platform
        │
        ▼  (<iframe> or Mobile WebView)
Player Browser / Casino App
```

Why this matters to your front-end code:
- **Your game runs inside an `<iframe>` or WebView:** You do not own the outer page, browser URL, or wallet UI. Cross-origin rules restrict cookies, storage, and fullscreen APIs in some containers.
- **Single build, many operators:** The exact same game bundle may launch in EUR, USD, GBP, or JPY across multiple regulated markets controlled solely by launch query params or the server's `/init` response.

---

## 2. Slot Math Terms Every Front-End Dev Must Know

Even though the server owns the math, front-end bugs often happen when UI text, paytables, or animations misunderstand math concepts:

| Term | Meaning | Why It Matters in the Front End |
| :--- | :--- | :--- |
| **RTP (Return to Player)** | Long-term percentage of total bets returned to players (e.g., `96.2%`). | Info/Help screens must display the **exact** RTP variant configured by `/init` (many studios ship `94%` / `96%` operator variants). |
| **Volatility (Variance)** | Low = frequent small wins; High = rare big wins. | Affects pacing: high-volatility games rely heavily on anticipation effects and clear Big/Mega Win celebration tiers. |
| **Hit Frequency** | Percentage of spins that produce any win. | Helps QA spot broken payline highlights vs. normal non-winning stretches. |
| **Max Win Cap** | Maximum multiplier per round (e.g., `5,000× bet`). | If a bonus hits the max cap early, the front end must stop Free Spins cleanly and show the cap celebration. |
| **Bet vs. Total Bet** | Base coin/line bet vs. total stake deducted per spin. | Always label the total stake clearly and scale paytable payouts dynamically when the player changes bet. |

---

## 3. Jurisdictional & Regulatory UI Rules

Regulated markets (such as **UKGC**, **MGA**, **Ontario**, **Spain/DGOJ**) enforce strict client rules—many of which you already practiced in [`Royal Jewel Vault`](../../../resources/project-1-getting-ready-for-the-job-start/previous-projects/game-final/README.md):

- **Minimum Spin Duration (e.g., UKGC `2.5s`):** Enforce a minimum spin floor (`minSpinMs`) even if the player clicks rapidly; never allow instant `0.2s` spins where banned.
- **Feature Toggles by Jurisdiction:** Disable **Autoplay**, **Turbo / Quick Spin**, **Quick Stop** (slam stop), or **Bonus Buy** cleanly when jurisdiction flags forbid them—do not just hide buttons while leaving keyboard shortcuts (`Space` / `T`) active!
- **Reality Check Modal:** Track elapsed session time (or receive operator timer events) and show a modal with session duration, net win/loss, and *Continue* / *Exit* actions.
- **Clock & Net Position:** Some markets require a visible live clock (`HH:MM`) and session net spend/win indicator in the HUD.
- **No Misleading Celebrations ("Losses Disguised as Wins"):** Avoid celebrating a `0.5× bet` return with giant win fanfare when the player actually lost half their stake (in strict markets, celebrate only when `totalWin > bet` or label sub-bet returns calmly).

---

## 4. Currency, Locale & Launch Parameters

- **Format with `Intl.NumberFormat`:** Never hardcode `$` or `.00`. Support currency codes (`EUR`, `GBP`, `JPY` with 0 decimals, `BTC`/crypto tokens) and locale separators (`1,000.50` vs. `1.000,50`).
- **Integer vs. Minor Units (Cents):** Server APIs often send balances and payouts in **minor units** (e.g., `1050` cents = `10.50 EUR`) to avoid floating-point errors (`0.1 + 0.2 !== 0.3`). Convert cleanly at the display boundary only.
- **Common Launch Params:** `token` / `sessionId`, `gameId`, `currency`, `locale` / `lang`, `mode` (`real` vs. `fun`/`demo`), `lobbyUrl`, `depositUrl`, and jurisdiction flags.

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **Aggregator** | Middleware platform connecting many game studios to hundreds of casino operators through one integration. |
| **UKGC / MGA** | UK Gambling Commission / Malta Gaming Authority — major iGaming regulators with strict UI and spin-timing rules. |
| **Minor Units** | Integer currency amounts (such as cents or pence) used by servers to avoid JavaScript floating-point rounding bugs. |
