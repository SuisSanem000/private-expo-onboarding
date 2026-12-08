# `TURBO` Default Off, Full `RESET`/`STOP ALL`, and `localStorage` Session Persistence

Date: 2026-11-25

## Summary of Changes

1. **`TURBO` Always Starts OFF by Default (`main.ts`, `storage.ts`):**
   - Removed `turbo` from `PersistedSession` and startup restore so refreshing or opening the game always starts with `TURBO` off.
2. **Full `RESET` / `STOP ALL` Reset (`GameController.ts`, `main.ts`, `storage.ts`):**
   - Clicking `RESET` or `STOP ALL` unconditionally stops any running spin/auto/bonus flow and resets **everything** to initial round defaults: `balance = 1,000`, `bet = 10`, `win = 0`, `turbo = OFF` (`setTurboActive(false)`), `auto = OFF`, `bonus = OFF`, `muted = false`, initial 5×3 reel symbols, and clears saved `localStorage` (`clearSession()`).
3. **`localStorage` Session Persistence Across Refresh (`storage.ts`, `slotEngine.ts`, `backend.ts`, `GameController.ts`, `main.ts`):**
   - Why this is a good idea: In real slot games, players expect their balance, bet, current reels, mute setting, and any active Free Spins bonus to survive a page refresh—and having `RESET` / `STOP ALL` gives an explicit clean-slate reset button when desired.
   - Added `restoreState(...)` on `SlotEngine` / `LocalSlotBackend`, validated `loadSession`/`saveSession`/`clearSession` (`balance`, `bet`, `lastWin`, `muted`, 5×3 `grid`, and active `bonus`) wrapped in `try/catch` (Private Mode & iframe safe), and bonus-mood restoration in `GameController.start()`.

## Verification
- `vitest run`: **9/9 files, 33/33 tests passing**.
- `tsc --noEmit && npm run build`: clean TypeScript check & production Vite bundle.
- `! grep -rn "pixi" src/core/`: 0 matches.
