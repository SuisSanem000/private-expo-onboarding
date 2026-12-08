# Response 006 — Auto-Sync Rule Recorded in `docs/ai-assistant/rules.md`

**Date:** 2026-11-25

---

## 1. Which File Stores AI Assistant Rules?

- **[`docs/ai-assistant/rules.md`](../../ai-assistant/rules.md)** is the single rule file for how the AI assistant behaves in this project.

---

## 2. Rule Added

- **Automatic `game/` Sync with Meaningful Commit Messages:**
  - Whenever anything inside `game/` is modified and committed in this private repo, I will **automatically** sync `game/` to `SuisSanem000/royal-jewel-vault-slot` via a temporary `/tmp` clone using a matching, meaningful Conventional Commit message (so both GitHub Actions workflows trigger and both live URLs stay up to date while the two repos remain 100% decoupled).
- Also updated [`README.md`](../../../README.md) and [`docs/game-doc/github-actions-ci-cd.md`](../../game-doc/github-actions-ci-cd.md) to reflect this rule.
