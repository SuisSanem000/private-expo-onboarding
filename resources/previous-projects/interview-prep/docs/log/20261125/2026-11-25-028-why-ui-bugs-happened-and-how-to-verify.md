# Honest Answer: Why UI/Pacing Bugs Slipped Through & How We Can Verify Everything

Date: 2026-11-25

## Why Those UI & Pacing Bugs Happened
You are right to call that out. The honest reason is a gap between **unit/logic tests** and **real browser rendering**:

1. **Mocked Presentation in Tests:** `tests/controller/gameFlow.test.ts` mocks `PresentationAdapter` (`spinReels`, `showWins`, `showBanner` resolve immediately with `0ms` delay). That proves the **state machine, math, payout logic, UKGC rules, RGS error recovery, and `STOP ALL` cancellation** work deterministically—but it does **not** test real pixel coordinates, text wrapping, z-index stacking, or real-time animation feel (like `TURBO` speed).
2. **No Automated Visual / Browser E2E Suite Yet:** Without running the real PixiJS `<canvas>` inside a real headless browser (e.g., Playwright) to time spins and inspect rendered screenshots on desktop and mobile viewports, visual/UX bugs (`REFILL +1000` flicker, banner text overflow, `TURBO` pacing, mobile portrait squeeze) only showed up when you played it manually.

## What You Can Trust vs. What Should Be Browser-Tested
- **Proven by `31/31` Vitest Tests:** Payline evaluation, `WILD`/`SCATTER` math, Free Spins multipliers & re-triggers, FSM transitions & `reset()`, `runId` cancellation, `Intl.NumberFormat` & UKGC flags, `RgsSlotBackend` retries, and `computeStageLayout`.
- **Visual / Real-Time Behavior:** Now fixed in code (`TURBO` speed, `STOP ALL`, `wordWrap`, portrait layout), and best verified in a **real browser**.

## Next Step (Your Choice)
- **Option 1 — Add Playwright Browser E2E + Screenshot Verification:** I can add Playwright tests that open the real built game in headless Chromium (desktop + mobile portrait), click `SPIN`, `TURBO`, `AUTO`, `DEMO BONUS`, `STOP ALL`, assert real spin timing (`TURBO` < normal), and save screenshots for review.
- **Option 2 — 60-Second Manual Smoke Check:** Open https://suissanem000.github.io/royal-jewel-vault-slot/ (give GitHub Pages ~30s after the latest push), test normal `SPIN` vs `TURBO ON`, `AUTO` -> `STOP ALL`, `DEMO BONUS` -> `STOP ALL`, `INFO`, and resize the window.
