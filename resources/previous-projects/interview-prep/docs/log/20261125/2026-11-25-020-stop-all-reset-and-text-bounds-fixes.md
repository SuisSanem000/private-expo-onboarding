# Universal `STOP ALL` / `RESET` Cancellation, Control Locking & Popup Text-Bounds Fixes

Date: 2026-11-25

## Issues Reported & Root Causes

1. **Unstoppable `DEMO BONUS` / `AUTO` & Non-Working `RESET`:**
   - `GameController.handleReset()` returned early whenever `!this.isIdle`, and `HudView` dimmed/blocked `RESET` mid-spin or during bonus rounds.
   - `GameController`'s async spin/bonus loop (`executeSpin`, `runBonusRound`, `finishBonusRound`) had no cancellation token, and `ModalBanner` was mounted *above* `HudView` in `main.ts` with a full-screen `backdrop`, blocking clicks on HUD buttons whenever a banner was shown.
   - `AUTO` toggled `isIdle` back to `true` during the `450ms` inter-spin pause, allowing bet/`DEMO BONUS` controls to briefly unlock between auto-spins.
2. **Popup / Frame Text Overflow:**
   - `ModalBanner` (`580×220` yellow frame) rendered `subtitleText` without `wordWrap`, causing `'Each Winning Spin Boosts Multiplier: 1x → 2x → 3x → 5x'` to spill outside both edges of the yellow frame.
   - `PaytableModal` (`840×520` yellow frame) placed the single-line `SCATTER` payout text in column 2 without wrapping/width clamping, overflowing the right border.
   - `BonusHeaderBar` left-anchored `BONUS WIN` at `x = 525` instead of right-aligning inside the `780px` bar.

## Fixes Implemented

- **Always-On Cancellation (`GameStateMachine`, `GameController`, `ReelColumn`, `ReelGridView`, `Overlays`, `main.ts`):**
  - Added `GameStateMachine.reset('IDLE')` and `runId` cancellation token checking after every `await` inside `GameController`.
  - Added `ReelColumn.forceStop()`, `ReelGridView.forceStop()`, `ModalBanner.hideImmediate()` (plus click/tap-to-dismiss), and `PresentationAdapter.abortPresentation()` (also clearing pending `showWins` wait timers).
  - Kept `resetBtn` always enabled (`alpha = 1, cursor = 'pointer'`), switched its caption and crimson-gold highlight to **`STOP ALL`** whenever `AUTO`, `DEMO BONUS`, or `BONUS` is running, and mounted `hud` above `banner` in `main.ts` so `STOP ALL` / `RESET` is always clickable.
  - Locked `AUTO` (`setAutoEnabled(false)`) during manual spins and `BONUS` flows, while letting `AUTO ON` toggle off cleanly; locked `-` / `+` / `DEMO BONUS` / `INFO` consistently throughout `AUTO` and `BONUS`.
- **Word-Wrap & Frame-Safe Text Bounds (`Overlays.ts`, `HudView.ts`, `SlotStage.ts`):**
  - Widened `ModalBanner` to `640×250`, centered it over the reels, and added `wordWrap: true` + `fitTextWidth` / height clamping on both title and subtitle.
  - Expanded `PaytableModal` to `880×540`, split `SCATTER` into a 2-line wrapped block (`wordWrapWidth: 344`), wrapped title/rules, and clamped payout row text widths up to max bet (`50.00`).
  - Anchored `BonusHeaderBar` stats cleanly (left/center/right inside `780px`) and applied `fitTextWidth` clamping to HUD counters, buttons, and `SlotStage` title text.
- **Tests Added (`game/tests/controller/gameFlow.test.ts`):**
  - Added tests proving `handleReset()` immediately aborts `DEMO BONUS` (during `BONUS_INTRO`) and `AUTO` (mid-spin), resets engine balance/bonus state, and unlocks controls with zero lingering timers.

## Verification
- `vitest run`: **5/5 files, 20/20 tests passing**.
- `tsc --noEmit && npm run build`: clean TypeScript + Vite production build.
- `! grep -rn "pixi" src/core/`: 0 matches (core remains pure TypeScript).
