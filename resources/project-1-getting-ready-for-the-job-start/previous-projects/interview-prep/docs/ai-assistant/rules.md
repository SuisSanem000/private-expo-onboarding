# AI Assistant Rules

1. **Never touch `resources/`:** Strictly read-only. Only Simin modifies `resources/`. When using the 9 PNGs in the game, copy them into `game/public/assets/`.
2. **Keep structure simple & goal-first:**
   - `README.md` (root): Always clearly state current status, where `game/` lives, and what Simin should read/do next.
   - `docs/README.md`: Short guide with a table and links to everything inside `docs/`.
   - `docs/plan/PLAN.md`: Single source of truth for the task plan.
   - `docs/plan/TECH-GUIDE.md`: Plain-English guide to tools/concepts.
   - `docs/plan/STATUS.md`: Single live progress checklist.
   - `docs/log/YYYYMMDD/`: Archive of AI responses (`YYYY-MM-DD-NNN-short-slug.md`).
   - `docs/ai-assistant/rules.md`: This file — update it on every chat message that adds or changes a rule.
   - `game/`: Root-level folder for the playable PixiJS slot game (created once approved).
3. **Plan first, build on approval:** Do not write game code until Simin approves `docs/plan/PLAN.md`.
4. **Git discipline & auto-sync:** Always commit after every logical change with clear Conventional Commit messages, and push to the private repo (`SuisSanem000/exco-game-studio-interview-prep`). Whenever `game/` is modified, **automatically** sync `game/` to the public standalone repo (`SuisSanem000/royal-jewel-vault-slot`) via a temporary `/tmp` clone using the same meaningful Conventional Commit message (keeping zero `live` remote or shared history in this repo).
5. **Markdown-first replies:** Log every substantive response in `docs/log/YYYYMMDD/` and reply in chat with clickable `file://` links only.

---

## Rule History

| Date | Change |
| :--- | :--- |
| 2026-11-23 | Initial rules: `resources/` read-only, commit every change, living docs, plan before coding. |
| 2026-11-23 | Added markdown-first response logging (`docs/log/YYYYMMDD/`) and link-only chat replies. |
| 2026-11-23 | Confirmed `game/` -> clean standalone submission repo without `resources/`. |
| 2026-11-23 | Simplified repo into `README.md`, `docs/`, `ai-assitant/rules.md`, and `resources/`, targeting delivery tomorrow (`2026-11-24`). |
| 2026-11-23 | Moved AI rules to `docs/ai-assistant/rules.md`, grouped plan files into `docs/plan/`, added `docs/README.md`, and confirmed `game/` at project root. |
| 2026-11-24 | Decoupled `exco-game-studio-interview-prep` (private) and `royal-jewel-vault-slot` (public) completely—removed `live` remote so both repos have zero shared Git remote or history. |
| 2026-11-25 | Separate GitHub Actions & Pages URLs: this repo deploys to `.../exco-game-studio-interview-prep/dev/`; only sync `game/` to `royal-jewel-vault-slot` when Simin explicitly asks. |
| 2026-11-25 | Updated Rule 4: automatically sync `game/` changes to `royal-jewel-vault-slot` via `/tmp` clone with meaningful Conventional Commit messages while keeping both repos decoupled. |
