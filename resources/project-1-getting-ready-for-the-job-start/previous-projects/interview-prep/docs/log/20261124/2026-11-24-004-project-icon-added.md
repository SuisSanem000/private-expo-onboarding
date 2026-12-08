# Response 004 — Project Icon & Favicon Added

**Date:** 2026-11-24

---

## What Changed

1. **Browser & App Icons (`game/public/`):**
   - Generated `game/public/favicon.png` (`64×64`) and `game/public/apple-touch-icon.png` (`180×180`) from your Ruby high symbol (`game/public/assets/symbols/high_ruby.png`, leaving `resources/` untouched).
   - Linked both in [`game/index.html`](../../../game/index.html).
2. **Repository README Badges:**
   - Added the Ruby icon to the title in [`README.md`](../../../README.md) and [`game/README.md`](../../../game/README.md).
3. **Verified & Deployed Live:**
   - Re-ran `npm test` (`10/10` passing) and `npm run build` (`dist/` includes `favicon.png` & `apple-touch-icon.png`).
   - Committed, pushed to `origin/main`, and synced `game/` to `live` (`SuisSanem000/royal-jewel-vault-slot`) so the live GitHub Pages URL displays the new icon.
