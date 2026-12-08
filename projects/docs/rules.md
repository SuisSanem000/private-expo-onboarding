# Project Rules

Project-specific rules, domain facts, quality targets, and tools for [`projects/`](../). Universal behavior rules live separately in the locked root file [`core-ai-agent-rules.md`](../../_agent/rules/core-ai-agent-rules.md).

## Table of Contents

- [1. Domain & Scope Rules](#1-domain--scope-rules)
- [2. Quality & Style Additions](#2-quality--style-additions)
- [3. Project Constraints & Non-Negotiables](#3-project-constraints--non-negotiables)
- [4. Verification & Done Criteria](#4-verification--done-criteria)
- [5. Tooling & External Integrations](#5-tooling--external-integrations)
- [Glossary](#glossary)

---

## 1. Domain & Scope Rules

- **Multi-project structure:** Each project stores read-only inputs in `resources/<project-name>/` and project outputs inside `projects/<project-name>/`. Shared workspace docs live in [`projects/docs/`](.).
- **Reading-first `.md`-only rule:** Both [`p1-job-prep`](../p1-job-prep/) and [`p2-pixijs-mastery`](../p2-pixijs-mastery/) contain **only `.md` study files** inside topic folders so the user can read and learn first. Only add code files if the user explicitly asks to implement code later.
- **Project 1:** [`p1-job-prep`](../p1-job-prep/) using inputs from [`resources/project-1-getting-ready-for-the-job-start/`](../../resources/project-1-getting-ready-for-the-job-start/).
- **Project 2:** [`p2-pixijs-mastery`](../p2-pixijs-mastery/) using inputs from [`resources/project2-cto-said-learn-stuff/`](../../resources/project2-cto-said-learn-stuff/) (`cto-said-before-onboarding.md` and `start-prompt-PixiJS-v8-Mastery-Agent-Playbook.md`).
- **PixiJS v8 technical standard (Project 2):** Always teach and use **PixiJS `^8.0.0`** syntax (`await app.init()`, `app.canvas`, `GraphicsContext` + v8 chaining, `cacheAsTexture()`, `Assets.load()`, `BitmapText`, `cullable = true`, zero-GC `app.ticker` loops + object pooling, explicit `.destroy({ children: true, texture: true })`).

---

## 2. Quality & Style Additions

- Inherit all defaults from [`core-ai-agent-rules.md`](../../_agent/rules/core-ai-agent-rules.md) (concise Upper-B2 English, Table of Contents, working relative links, `kebab-case`, plain-English glossary).
- Organize every topic in its own cleanly named `kebab-case` subfolder with focused, concise `.md` guides.

---

## 3. Project Constraints & Non-Negotiables

- **Keep root harness untouched:** Never modify [`_agent/`](../../_agent/), [`README.md`](../../README.md), or [`.gitignore`](../../.gitignore) unless explicitly requested by the user or required by an approved spec.
- **Keep `resources/` read-only:** Never create, edit, move, rename, or delete anything inside [`resources/`](../../resources/).
- **Keep all project work in `projects/`:** All study docs and future deliverables stay inside [`projects/`](../).
- **Feature branches & PRs (`private-remote`):** Never commit or push directly to `main`. Always branch (`feat/...` or `fix/...`), push, and open a Pull Request via `gh pr create` for GitHub Copilot review.
- **Naming:** Use strict `kebab-case` for all folders and files inside [`projects/`](../), except standard uppercase entry points (`README.md`, `STATE.md`, `PLAN.md`).

---

## 4. Verification & Done Criteria

- Verify that [`p1-job-prep/`](../p1-job-prep/) and [`p2-pixijs-mastery/`](../p2-pixijs-mastery/) contain zero non-`.md` files while in reading-first mode.
- Verify every `.md` file has a Table of Contents, glossary, strict `kebab-case` naming, and working relative links.
- Update [`STATE.md`](STATE.md) after every completed milestone.

---

## 5. Tooling & External Integrations

- **GitHub CLI (`gh`):** Used to create Pull Requests (`gh pr create`) from feature branches so GitHub Copilot automatically reviews every diff.
- **Official references:** PixiJS v8 Guides and Performance Tips linked in [`cto-said-before-onboarding.md`](../../resources/project2-cto-said-learn-stuff/cto-said-before-onboarding.md).

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **Reading-First (`.md`-Only)** | Structuring a project strictly as markdown study docs until the developer asks to build code. |
| **PR (Pull Request)** | GitHub review workflow merging a feature branch (`feat/...` or `fix/...`) into `main`. |
