---
name: log-and-sync
description: >-
  Use this skill at the end of a task or milestone to write a concise log entry,
  update STATE.md and README.md, sync any changed rules, check links, and
  commit/push according to Git Mode.
---

# Log & Sync

Close every completed unit of work cleanly so the next session picks up with zero friction.

## Steps

1. **Write Log Entry *(every substantive response)***
   - Save every response, analysis, summary, or walkthrough to `docs/logs/YYYYMMDD/YYYY-MM-DD-NNN-<file-or-topic-slug>.md` (ordered `001`, `002`, ... per date, named after the source file or topic; see [logs README](../../../docs/logs/README.md)).
   - Keep it concise Upper-B2 English with bullet lists, tables, and clickable links.

2. **Update Living State & Root README**
   - Update [STATE.md](../../../docs/STATE.md): focus, checklist, blockers, next step, and one new `Changelog` row.
   - Update [README.md](../../../README.md) if project status, structure, or next step changed.

3. **Sync Rules *(if preferences changed)***
   - If the user added or changed a workflow rule in chat, update the matching `_agent/rules/*.md` file and add a row to its `Rule History` table.

4. **Verify Links**
   - Check that all relative markdown links in modified `.md` files resolve to existing paths.

5. **Commit & Push Safely**
   - Review `git status` and `git diff` to keep secrets and private `resources/` safe.
   - Commit atomically with Conventional Commits (`feat`, `fix`, `docs`, `refactor`, `test`, `chore`).
   - Check `Git Mode` in [STATE.md](../../../docs/STATE.md): push only when allowed (`private-remote`, or explicitly approved `public-deliverable`); never push in `local-only`.

6. **Reply With Log Link Only**
   - Output **only** the clickable `file://` markdown link to the saved log file in chat—never put response prose or summaries in chat.
