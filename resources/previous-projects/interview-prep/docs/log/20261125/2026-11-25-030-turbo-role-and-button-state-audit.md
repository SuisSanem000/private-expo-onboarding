# What `TURBO` Does & Full Button Enable/Disable Audit

Date: 2026-11-25

## 1. What `TURBO` Is Supposed to Do
`TURBO` is **not** only for `AUTO`—it is a global spin-speed preference (like `SFX ON / MUTED`) that speeds up **every** spin (manual `SPIN`, `AUTO`, and `BONUS` Free Spins):
- Faster reel scroll (`75` vs `42`), snappy landing bounce (`0.10s` vs `0.24s`), faster reel stop delays (`80ms + 35ms` stagger vs `520ms + 210ms`), shorter win hold (`350ms` vs `900ms`), and shorter `AUTO`/`BONUS` inter-spin pauses (`120ms`).
- Because it only affects presentation speed, toggling `TURBO` at any time is safe—except in `?ukgc=1` compliance mode, where `TURBO` is disabled (`alpha = 0.35`).

## 2. Full Button State Audit (Enable / Disable Matrix)

| Button | `IDLE` (can spin) | `IDLE` (`balance < bet`) | `SPINNING` (manual) | `AUTO` active | `BONUS` (`DEMO BONUS` / Free Spins) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `SPIN` / `STOP` | Enabled (`SPIN`) | Disabled | Enabled (`STOP` once, then disabled) | Disabled (or `STOP` mid-spin) | Disabled (`BONUS`) / `STOP` mid-spin |
| `-` / `+` (Bet) | Enabled | Enabled (adjust bet down!) | Disabled | Disabled | Disabled |
| `DEMO BONUS` | Enabled | **Disabled** *(fixed!)* | Disabled | Disabled | Disabled |
| `INFO` (Paytable) | Enabled | Enabled | Disabled | Disabled | Disabled |
| `AUTO` | Enabled | Disabled | Disabled | Enabled (`AUTO ON` to stop) | Disabled (unless `AUTO` was already on) |
| `TURBO` | Enabled *(disabled in UKGC)* | Enabled *(disabled in UKGC)* | Enabled *(disabled in UKGC)* | Enabled *(disabled in UKGC)* | Enabled *(disabled in UKGC)* |
| `SFX ON` / `FS` | Enabled | Enabled | Enabled | Enabled | Enabled |
| `RESET` / `STOP ALL` | Enabled (`RESET`) | Enabled (`RESET`) | Enabled (`RESET`) | Enabled (`STOP ALL`) | Enabled (`STOP ALL`) |
| `REFILL +1000` | Hidden | Visible & Enabled | Hidden | Hidden | Hidden |

## 3. Subtle Fixes Applied
1. **`DEMO BONUS` when `balance < bet` (`HudView.ts`, `main.ts`):** Previously stayed visually bright (`alpha = 1`) even though `canSpin()` was `false`. Now properly dims (`alpha = 0.4`, `cursor = 'default'`) whenever `!canSpin`.
2. **Mid-spin `AUTO ON` → `AUTO` (`GameController.ts`):** `stopAutoSpin()` now calls `syncHud(...)` even when `fsm.state !== 'IDLE'` so `AUTO` dims immediately when turned off mid-spin.

## Verification
- `vitest run`: **8/8 files, 31/31 tests passing**.
- `tsc --noEmit && npm run build`: clean production build.
- `! grep -rn "pixi" src/core/`: 0 matches.
