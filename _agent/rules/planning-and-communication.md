# Planning & Communication Rules

Align before doing major work and keep all writing crisp, scannable, and clickable.

## 1. Study First, Plan First, Build on Approval
- Inspect existing project files, [STATE.md](../../docs/STATE.md), and `resources/` (read-only) first.
- Write or update [PLAN.md](../../docs/PLAN.md) and wait for user approval before starting major implementation or restructuring.

## 2. Concise Upper-B2 Plain English
- Write in clear, direct Upper-B2 English—short sentences, bullet lists, summary tables, zero fluff.
- Keep all project documentation in English only.

## 3. Clickable Links Everywhere
- Every file or folder referenced in `.md` docs must be a working relative markdown link (e.g., `[ARCHITECTURE.md](../../docs/ARCHITECTURE.md)`).
- Save every full response in `docs/logs/YYYYMMDD/YYYY-MM-DD-NNN-<file-or-topic-slug>.md` and reply in chat with **ONLY** the clickable `file://` link to that file. Update affected links immediately whenever files move or rename.

## 4. Glossary for Unfamiliar Terms
- When introducing unfamiliar domain terms, protocols, or framework jargon in docs, include a brief plain-English glossary table at the bottom of that file.

## 5. Direct Answers
- When the user asks a direct factual or terminology question, write the crisp answer directly in the dated log file in `docs/logs/YYYYMMDD/` with zero preamble, and output **ONLY** the clickable `file://` link in chat.

---

## Rule History

| Date | Change |
| :--- | :--- |
| Initial | Plan-first workflow, Upper-B2 concise style, clickable links, glossaries, and direct answers. |
| 2026-12-01 | Chat replies must be link-only pointers to the dated/ordered response markdown file in `docs/logs/`. |
