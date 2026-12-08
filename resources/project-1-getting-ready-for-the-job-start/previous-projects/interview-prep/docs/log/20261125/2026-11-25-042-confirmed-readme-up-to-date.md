# Confirmed: `game/README.md` & Public Repo `README.md` Are 100% Up to Date

Date: 2026-11-25

Verified [`game/README.md`](../../../game/README.md) (identical to `SuisSanem000/royal-jewel-vault-slot` at `0aa3bfe`) already reflects every latest change:
- Whole-integer bet steps (`10, 20, 50, 100, 200, 500`, default `10`) and `1,000` starting credits
- `TURBO` off by default, ~5× turbo pacing, full `RESET` / `STOP ALL` reset (clearing `localStorage`), and session persistence across reload (`storage.ts`)
- Background tab/minimize freeze (`PausableTimerManager`), `768×768` Lanczos WebP atlas + `3×` DPR support, `33/33` Vitest coverage, Table of Contents, and Testing & QA Procedures.
