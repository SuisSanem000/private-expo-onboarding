# When `DEMO BONUS` Stops & Background Tab / Minimize Timer Freeze

Date: 2026-11-25

## 1. When Does `DEMO BONUS` Stop?
- `DEMO BONUS` awards **8 Free Spins** (or `10 / 12` if 4/5 Scatters land, plus any Scatter re-triggers during the round).
- It stops automatically when `spinsRemaining` reaches `0` (showing `BONUS COMPLETE!` and returning to `IDLE`), **or** immediately whenever you click **`STOP ALL`**.

## 2. What Was Fixed for Tab-Switch / Minimize / Backgrounding
Previously, `document.visibilitychange` paused PixiJS `Ticker`, GSAP, and Web Audio, **but native `setTimeout` timers** in `ReelColumn`, `GameController`, `ModalBanner`, and `main.ts` kept ticking in the background—which could fire reel landings or `AUTO`/`BONUS` transitions while GSAP was paused.

- **Minimal Fix ([`game/src/core/timers.ts`](../../../game/src/core/timers.ts)):** Added a pure `PausableTimerManager` (`gameTimers`) that snapshots remaining milliseconds on `pauseAll()` and resumes from the exact remaining millisecond on `resumeAll()`.
- **Wired to `visibilitychange` + `pagehide`/`pageshow` ([`main.ts`](../../../game/src/main.ts)):** Leaving the tab, minimizing the browser, or locking a mobile phone now cleanly freezes PixiJS `Ticker`, GSAP, Web Audio, **and** every reel/banner/auto/bonus timer, resuming seamlessly on return.
- **Added Unit Test ([`timers.test.ts`](../../../game/tests/core/timers.test.ts)):** Verified **`9/9` files, `32/32` Vitest tests**, `tsc --noEmit`, `vite build`, and `0` Pixi/DOM imports in `src/core/`.
