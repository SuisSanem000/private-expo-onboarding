# Response 018 — Exhaustive Bug Audit & 9 Surgical Fixes

**Date:** 2026-11-25

---

## Bugs Found & Fixed Across `game/src/`

1. **Duplicate `SCATTER` on `forceBonus` (`slotEngine.ts`):** `generateGrid(true)` now checks `!grid[col].includes('SCATTER')` before placing a Scatter on reels `0, 2, 4`, preventing 2 Scatters in one column.
2. **PixiJS v8 Resize Timing (`SlotStage.ts`):** Switched `window.addEventListener('resize', ...)` to `this.app.renderer.on('resize', ...)` so `app.screen.width`/`height` are guaranteed up to date when scaling/centering, and adjusted top title spacing (`y = 26`, `fontSize: 28`).
3. **Tab-Switch / Lag-Spike Reel Gaps (`ReelColumn.ts`):** Clamped `deltaSeconds` (`Math.min(deltaSeconds, 0.05)`) and switched sprite wrap from `if` to `while` so switching browser tabs mid-spin never leaves blank reel gaps; also cleared `gsap.killTweensOf(this)` and `this.y = 0` on `startSpin()`.
4. **Layout Overlaps (`ReelGridView.ts`, `Overlays.ts`, `main.ts`):** Reduced default `cellSize` from `148` to `140` (`reels.y = 120`, cabinet `y = 100..560`) and `BonusHeaderBar` height to `44` (`y = 48..92`), giving clean 8px+ breathing room above the cabinet and below it for `RESET`, `REFILL +1000`, and `DEMO BONUS`.
5. **Quick-Stop Audio Spike (`ReelGridView.ts`):** Guarded `quickStop()` so `playReelStop` fires once on slam-stop instead of 5 simultaneous oscillators.
6. **Mid-Spin HUD Lock & `REFILL +1000` Flash (`GameController.ts`, `HudView.ts`, `main.ts`):** Passed explicit `isIdle` state so `REFILL +1000` only appears when idle and `balance < bet`, and dimmed/cursor-locked `-`, `+`, `DEMO BONUS`, `RESET`, and `INFO` during spins.
7. **Mid-Spin `DEMO BONUS` & Duplicate `STOP` Clicks (`GameController.ts`):** Split `handleDemoBonus()` from `handleSpin()` so clicking `DEMO BONUS` mid-spin cannot trigger `quickStopReels()`, and disabled `STOP` after the first quick-stop click.
8. **Auto-Spin Timer Stacking & Modal Pause (`GameController.ts`, `main.ts`):** Added `autoTimer` tracking + `stopAutoSpin()` so manual spins cannot stack duplicate auto-spin timers and opening `INFO` pauses `AUTO`.
9. **Dynamic Bet Paytable (`Overlays.ts`, `main.ts`):** `PaytableModal.updatePayouts(bet)` now shows exact credit payouts for the active bet.

---

## Verified & Auto-Synced

- **Tests:** `13/13` Vitest tests passing (including new regression tests for `forceBonus` uniqueness, mid-spin HUD locks, `handleDemoBonus()` guard, and single `STOP` quick-stop).
- **Build:** `tsc --noEmit` & `vite build` clean; zero PixiJS imports in `src/core/`.
- **Both GitHub Actions Pages Deployments Verified:**
  - Public EXCO Demo: https://suissanem000.github.io/royal-jewel-vault-slot/
  - Dev Preview: https://suissanem000.github.io/exco-game-studio-interview-prep/dev/
