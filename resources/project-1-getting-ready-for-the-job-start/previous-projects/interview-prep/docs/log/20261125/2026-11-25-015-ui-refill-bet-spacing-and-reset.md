# Response 015 — Fixed `REFILL +1000` Bug, Centered `BET -/+`, Added `RESET` Button

**Date:** 2026-11-25

---

## 1. What `REFILL +1000` Is (and the Bug You Spotted!)

- **Purpose:** A demo top-up button meant to appear **only** when your balance drops below your current bet (`balance < bet`), so you never get stuck at `0.00`.
- **Why it popped up at `940.00`:** `main.ts` was checking `!canSpin`, and `GameController` passed `canSpin = false` while the reels were spinning—causing `REFILL +1000` to flash on every base spin!
- **Fixed:** Changed the condition in [`game/src/main.ts`](../../../game/src/main.ts) to `balance < bet && !bonus.active`.

---

## 2. Centered `BET` Between `-` and `+`

- Centered the `BET` label and value (`x = 300`) symmetrically between `-` (`x = 212`) and `+` (`x = 350`) in [`game/src/presentation/ui/HudView.ts`](../../../game/src/presentation/ui/HudView.ts), removing the awkward gap.

---

## 3. Added In-App `RESET` Button

- Added a **`RESET`** button (top-left of the HUD) wired to `GameController.handleReset()` and `SlotEngine.reset()` so you can start over (`1000.00` balance, `5.00` bet, `0.00` win) anytime without refreshing the browser.
- Verified with `11/11` Vitest tests + production build, and auto-synced to `SuisSanem000/royal-jewel-vault-slot`.
