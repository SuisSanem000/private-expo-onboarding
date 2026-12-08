# Removed `.5` / Decimal Awards for Clean Whole-Integer Payouts

Date: 2026-11-25

## Why `.5` Appeared Before
Previously, `BET_STEPS` was `[1, 2, 5, 10, 20, 50]` (default `5`), while `lineBet = bet / 10`. On bet `5`, `lineBet = 0.5`, which turned odd paytable multipliers (`3`, `5`, `15`, `25`) into `1.5`, `2.5`, `7.5`, `12.5`.

## Fix Applied
- Updated `BET_STEPS` in [`config.ts`](../../../game/src/core/config.ts) to **`[10, 20, 50, 100, 200, 500]`** with default bet **`10`** (`lineBet = 1`), so every paytable, scatter, and bonus-multiplier award across all bet levels is a **clean whole integer** (`1`, `2`, `5`, `10`, `20`, `50` × paytable).
- Updated default UI placeholders (`HudView.ts`, `Overlays.ts`), `game/README.md`, and unit/flow test assertions (`backend.test.ts`, `slotEngine.test.ts`, `gameFlow.test.ts`).
- Verified: **`9/9` files, `32/32` Vitest tests**, `tsc --noEmit`, `vite build`, and `0` Pixi/DOM imports in `src/core/`.
