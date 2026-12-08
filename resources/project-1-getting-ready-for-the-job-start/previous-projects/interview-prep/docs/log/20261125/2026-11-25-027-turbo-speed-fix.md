# Fixed `TURBO` Mode Speed, Snappier Reel Bounce & Shorter Win/Pause Waits

Date: 2026-11-25

## What Was Wrong
Clicking `TURBO` toggled the `TURBO ON` button, but in practice felt nearly identical to normal spins because:
- `ReelColumn.startSpin()` used the same scroll speed (`42`) and landing bounce duration (`0.24s`) in both normal and turbo modes.
- `ReelGridView.spinTo()` still waited `220ms + 4 × 90ms` (`580ms` + bounce `240ms` = `820ms`).
- `showWins()` (`900ms` / `1400ms`) and `GameController` inter-spin `AUTO`/`BONUS` pauses (`450ms`) were not shortened in turbo mode.

## Fixes Implemented
- **Faster Reel Scroll & Snappier Landing ([`ReelColumn.ts`](../../../game/src/presentation/reels/ReelColumn.ts), [`ReelGridView.ts`](../../../game/src/presentation/reels/ReelGridView.ts)):**
  - `startSpin(turbo)` increases scroll speed (`42 → 75`), increases vertical motion blur (`7 → 10` when reduced-motion is off), and tightens landing bounce (`0.24s, -18px` → `0.10s, -10px`).
  - `spinTo()` tightens turbo stop delays to `baseDelay = 80ms`, `stagger = 35ms` (`~320ms` total spin vs `~1600ms` normal — ~5× faster).
- **Shorter Win & Inter-Spin Waits ([`GameController.ts`](../../../game/src/controller/GameController.ts), [`main.ts`](../../../game/src/main.ts)):**
  - `showWins(..., turbo)` shortens win hold from `900ms → 350ms` (and Big/Mega Win banner from `1400ms → 750ms`).
  - Inter-spin `AUTO` and `BONUS` pauses clamp to `120ms` when turbo is active.

## Verification
- `vitest run`: **8/8 files, 31/31 tests passing**.
- `tsc --noEmit && npm run build`: clean production build.
- `! grep -rn "pixi" src/core/`: 0 matches.
