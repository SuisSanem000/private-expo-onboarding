# Response 013 — Separated Asset Normalization Script & Highlighted in README

**Date:** 2026-11-25

---

## What Changed

1. **Extracted Standalone Script ([`game/scripts/normalize-assets.mjs`](../../../game/scripts/normalize-assets.mjs)):**
   - Cleanly separates the designer-handoff renaming (`Symbol high_4.png` -> `high_amethyst.png`, `symbol_high3.png` -> `high_emerald.png`, `symbol_low4.png` -> `low_j.png`, etc.) and `512×512` resizing into its own script (`npm run assets:normalize` in `game/package.json`).
   - Kept minimal and ready to evolve into a full studio asset pipeline (spritesheet packing, WebP conversion, validation).
2. **Highlighted in [`game/README.md`](../../../game/README.md):**
   - Added [`scripts/normalize-assets.mjs`](../../../game/scripts/normalize-assets.mjs) to the architecture tree and linked it directly in Section 5 (*Proactive Asset Normalization Pipeline*) so Serhii sees it immediately.
3. **Auto-Synced to Public Repo:**
   - Verified `npm test` (`10/10`) + `npm run build`, pushed to `origin/main`, and automatically synced `game/` to `SuisSanem000/royal-jewel-vault-slot` with a meaningful commit message.
