# Project Plan

Active plan for work inside [`projects/`](../). Update this file and get user approval before executing major new phases.

## Table of Contents

- [Goal](#goal)
- [Scope & Non-Goals](#scope--non-goals)
- [Ordered Steps](#ordered-steps)
- [Verification](#verification)
- [Glossary](#glossary)

---

## Goal

Maintain clean, topic-separated **`.md`-only reading and learning libraries** for both **Project 1** ([`projects/p1-job-prep/`](../p1-job-prep/)) and **Project 2** ([`projects/p2-pixijs-mastery/`](../p2-pixijs-mastery/)) first, before any code implementation is started on explicit user request.

---

## Scope & Non-Goals

- **In Scope:**
  - Keeping [`projects/p1-job-prep/`](../p1-job-prep/) (`6` topic folders, `11` guides + `README.md`) and [`projects/p2-pixijs-mastery/`](../p2-pixijs-mastery/) (`5` topic folders, `9` guides + `README.md`) strictly `.md`-only for study first.
  - Keeping [`STATE.md`](STATE.md), [`rules.md`](rules.md), and [`logs/`](logs/) up to date.
  - Committing on feature branches (`feat/...` or `fix/...`), pushing, and opening Pull Requests via `gh pr create`.
- **Out of Scope (Non-Goals):**
  - Writing application code inside `p1-job-prep/` or `p2-pixijs-mastery/` unless the user explicitly asks to move from reading to implementation.
  - Editing anything inside [`resources/`](../../resources/) (strictly read-only).
  - Modifying locked root harness files ([`_agent/`](../../_agent/), [`README.md`](../../README.md), [`.gitignore`](../../.gitignore)) without explicit approval.

---

## Ordered Steps

1. **Project 1 (Done — Study Library):** Complete EXCO Game Studio preparation library inside [`projects/p1-job-prep/`](../p1-job-prep/) (`6` topic folders, `11` guides + [`README.md`](../p1-job-prep/README.md)).
2. **Project 2 (Done — Study Library):** Complete PixiJS v8 mastery & performance study library inside [`projects/p2-pixijs-mastery/`](../p2-pixijs-mastery/) (`5` topic folders, `9` guides + [`README.md`](../p2-pixijs-mastery/README.md)).
3. **Optional Future Code Phase (On User Request):** After the user finishes reading both libraries, create an implementation plan if requested to build hands-on Vite/TypeScript/PixiJS v8 labs or job-prep code.

---

## Verification

- Confirm **zero non-`.md` files** exist inside [`projects/p1-job-prep/`](../p1-job-prep/) or [`projects/p2-pixijs-mastery/`](../p2-pixijs-mastery/).
- Confirm every `.md` file has a Table of Contents, glossary, strict `kebab-case` filename (except `README.md`, `STATE.md`, `PLAN.md`), and working relative links.
- Confirm [`resources/`](../../resources/) remains untouched and every change ships via feature branch + PR.

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **Docs-Only First** | Delivering structured `.md` study guides first so the developer learns concepts before writing code. |
| **Batching** | Grouping multiple sprites that share GPU state into a single draw call to keep frame times low. |
