# Removed Unnecessary `.00` from Credit UI Numbers

Date: 2026-11-25

## What Changed
- Updated [`formatCredits`](../../../game/src/core/format.ts) so plain credit numbers (no `?currency=...`) use `minimumFractionDigits: 0, maximumFractionDigits: 2` (`1,000`, `5`, `0`, `2.5`, `12.75`), while currency mode (`?currency=EUR`/`USD`) keeps standard 2-decimal currency formatting (`$12.50`).
- Updated initial placeholder strings in [`Overlays.ts`](../../../game/src/presentation/ui/Overlays.ts) (`BONUS WIN: 0`, `FOR BET 5`).
- Updated [`format.test.ts`](../../../game/tests/core/format.test.ts) (`31/31` Vitest tests passing, `tsc --noEmit`, `vite build` clean).
