# Response 003 — Separate Dev GitHub Actions & `/dev/` Pages URL

**Date:** 2026-11-25

---

## What Was Separated

1. **Separate GitHub Actions & Hosting URLs:**
   - **This Repo (`exco-game-studio-interview-prep`):** Added [`.github/workflows/deploy-dev.yml`](../../../.github/workflows/deploy-dev.yml) to test, build `game/`, and deploy to its own separate URL ending in `/dev/`:
     - **Dev Preview URL:** https://suissanem000.github.io/exco-game-studio-interview-prep/dev/
   - **Company Repo (`royal-jewel-vault-slot`):** Remains completely independent at:
     - **Public Demo URL:** https://suissanem000.github.io/royal-jewel-vault-slot/
2. **Manual Promotion Workflow:**
   - Future edits in `game/` here automatically deploy only to the `/dev/` URL.
   - `royal-jewel-vault-slot` is updated **only** when you explicitly say it looks good and ask me to push the updates there.
3. **Updated Rules & Root README:**
   - Recorded this rule in [`docs/ai-assistant/rules.md`](../../ai-assistant/rules.md) and updated [`README.md`](../../../README.md).
