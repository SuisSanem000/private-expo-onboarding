# RGS Protocol & State Recovery

How the front end connects cleanly to **EXCO's game server (RGS)**, handles network failures safely, and restores interrupted rounds. Back to [`README.md`](../README.md).

## Table of Contents

- [1. Server vs. Client Boundary](#1-server-vs-client-boundary)
- [2. Standard RGS Round Lifecycle](#2-standard-rgs-round-lifecycle)
- [3. Idempotency, Retries & Disconnect Handling](#3-idempotency-retries--disconnect-handling)
- [4. Unfinished Round Recovery & Operator Bridge](#4-unfinished-round-recovery--operator-bridge)
- [Glossary](#glossary)

---

## 1. Server vs. Client Boundary

In regulated B2B iGaming, **never trust client math**:
- **Server (RGS) owns:** RNG, reel stop positions / final grid, line & scatter evaluation, balance updates, bet validation, and persistent round state.
- **Front End owns:** Sending player intent (`spin`, `bonusPick`, `collect`), keeping a clean `GameBackend` transport layer (separate from PixiJS!), animating the server's exact `SpinResult`, and displaying balance accurately.
- **Why your `GameBackend` abstraction works:** In [`Royal Jewel Vault`](../../../resources/project-1-getting-ready-for-the-job-start/previous-projects/game-final/src/core/backend.ts), `GameController` talks to `GameBackend` (`LocalSlotBackend` vs. `RgsSlotBackend`). At EXCO, keep all HTTP/WebSocket transport inside that adapter layer so rendering code stays 100% transport-agnostic.

---

## 2. Standard RGS Round Lifecycle

| Endpoint / Step | What Happens | Key Front-End Action |
| :--- | :--- | :--- |
| **1. `/init` (Authenticate & Boot)** | Validates launch `token`, returns player `balance`, `currency`, `betSteps`, `rtp`, paytable config, and any `unfinishedRound`. | Configure formatter, jurisdiction flags, and restore unfinished bonus before entering `IDLE`. |
| **2. `/spin` (or `/play`)** | Sends `bet`, optional `action` (`SPIN` / `BONUS_BUY`), and unique **`Idempotency-Key`**. Server returns `roundId`, `grid`, `wins`, `totalWin`, `balanceAfter`, and `bonusState`. | Start reel spin immediately (or after short request), hold outcome privately until reels land, then animate wins. |
| **3. Bonus Step (e.g. `/action` or free spin)** | Advances Free Spins, Hold & Win, or Pick-and-Win choices on the server for the active `roundId`. | Update remaining spins/multiplier only after the server confirms and the visual step lands. |
| **4. `/settle` (if two-phase)** | Finalizes round closure on the RGS/wallet if the studio uses separate debit + credit settlement. | Unlock `IDLE` state and allow next bet change or spin. |

---

## 3. Idempotency, Retries & Disconnect Handling

Mobile players ride trains and lose 4G mid-spin. Handle network drops gracefully:
- **Use an `Idempotency-Key` (UUID per spin attempt):** If a `/spin` request times out after 5 seconds and the client retries, sending the **exact same** `Idempotency-Key` guarantees the server returns the original round result instead of charging the player twice!
- **Disable Spin During Pending Requests:** Never let impatient tapping queue duplicate `/spin` calls.
- **Safe Timeout & Recovery Overlay:** If retries fail, pause autoplay, stop spinning reels gracefully (or show a `CONNECTION LOST` modal with *Retry* / *Reload*), and keep the `Idempotency-Key` until resolved or reloaded.

---

## 4. Unfinished Round Recovery & Operator Bridge

- **Unfinished Round Restore:** If a player closes the tab during Free Spins (spin `3` of `8`) and re-opens the game tomorrow, `/init` returns the saved `bonusState` (`spinsRemaining`, `multiplier`, `accumulatedWin`, last `grid`). Your front end must skip base `IDLE`, restore the bonus backdrop/header, and let them finish the remaining Free Spins seamlessly!
- **Operator `postMessage` Bridge:** Inside an operator `<iframe>`, the parent casino window often exchanges `window.parent.postMessage(...)` events for:
  - `gameReady` / `loadingProgress`
  - `balanceChanged` / `refreshBalance` (when player deposits in another modal)
  - `openLobby` / `openDeposit` / `realityCheckAction`
  - Always validate `event.origin` or agreed message schema before acting on incoming `postMessage` events.

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **`Idempotency-Key`** | Unique request ID ensuring that retrying a timed-out spin returns the same result instead of placing a second bet. |
| **Unfinished Round** | An active spin or bonus saved on the server when a player disconnects so it can resume cleanly on reload. |
| **`postMessage`** | Standard browser API for safe cross-origin communication between a game `<iframe>` and the parent casino page. |
