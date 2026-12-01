# Git & Logging Rules

Keep version history clean, project state current, and chat replies concise.

## 1. Atomic Conventional Commits
- Commit after every logical change. Never bundle unrelated edits across tasks.
- Use Conventional Commits: `feat(scope): ...`, `fix(scope): ...`, `docs(scope): ...`, `refactor(scope): ...`, `test(scope): ...`, `chore(scope): ...`.

## 2. Explicit Push Policy
Follow `Git Mode` in [STATE.md](../../docs/STATE.md):
- `local-only` (default): Commit locally only; **never** push to any remote.
- `private-remote`: Commit and push after every logical change.
- `public-deliverable`: Push only clean, decoupled deliverables when explicitly approved by the user.

## 3. Privacy & `.gitignore` Hygiene
- Never commit secrets, `.env` files, or private `resources/` to public repositories.
- Update `.gitignore` immediately whenever new generated, cache, or local-only directories appear.

## 4. Living State & Markdown-First Logs
- Update [STATE.md](../../docs/STATE.md) after every milestone (focus, checklist, blockers, next step, changelog).
- Save every full response, analysis, walkthrough, or report to `docs/logs/YYYYMMDD/YYYY-MM-DD-NNN-<file-or-topic-slug>.md` (named by date, daily sequence order `NNN`, and target file or topic; see [logs README](../../docs/logs/README.md)).
- Reply in chat with **ONLY** the clickable `file://` link to that log file—never write response text, summaries, or headings directly in chat.

## 5. Self-Updating Rules
- Whenever the user adds or changes a workflow preference in chat, immediately update the matching `_agent/rules/*.md` file and add a row to its `Rule History` table.

---

## Rule History

| Date | Change |
| :--- | :--- |
| Initial | Atomic commits, `Git Mode` push policy, privacy hygiene, markdown-first logging, and self-updating rules. |
| 2026-12-01 | Enforce saving every response to dated/ordered file-based logs and replying in chat with only the clickable `file://` link. |
