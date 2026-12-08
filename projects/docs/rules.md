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

- **Multi-project structure:** Each project stores read-only inputs in `resources/<project-name>/` and implementation files inside `projects/<project-name>/`. Shared workspace docs live in [`projects/docs/`](.).
- **Project 2 (active focus first):** [`project2-cto-said-learn-stuff`](../project2-cto-said-learn-stuff/) using inputs from [`resources/project2-cto-said-learn-stuff/`](../../resources/project2-cto-said-learn-stuff/):
  - [`cto-said-before-onboarding.md`](../../resources/project2-cto-said-learn-stuff/cto-said-before-onboarding.md) (CTO's PixiJS v8 intro and performance tips links).
  - [`start-prompt-PixiJS-v8-Mastery-Agent-Playbook.md`](../../resources/project2-cto-said-learn-stuff/start-prompt-PixiJS-v8-Mastery-Agent-Playbook.md) (5-phase hands-on PixiJS v8 mastery curriculum).
- **Project 1 (queued):** [`project-1-getting-ready-for-the-job-start`](../project-1-getting-ready-for-the-job-start/) using inputs from [`resources/project-1-getting-ready-for-the-job-start/`](../../resources/project-1-getting-ready-for-the-job-start/) (previous projects and interview prep).
- **PixiJS v8 technical rules (Project 2):**
  - Use **PixiJS `^8.0.0`** syntax only (never deprecated v7 APIs).
  - Bootstrap asynchronously with `const app = new Application(); await app.init({ ... });` and mount `app.canvas` (never `app.view`).
  - Use `GraphicsContext` for shared vector geometry and v8 chaining (`rect(...).fill(...)`, never `beginFill` / `endFill`).
  - Use `cacheAsTexture()` (never `cacheAsBitmap`), `Assets.load(...)` with spritesheet atlases, `BitmapText` for fast-changing numbers, and `cullable = true` on off-screen objects.
  - Keep `app.ticker` loops zero-GC (no temporary `new Point()`, arrays, or closures per tick) and use object pooling for frequent entities.
  - Clean up scenes and temporary textures explicitly with `.destroy({ children: true, texture: true })`.

---

## 2. Quality & Style Additions

- Inherit all defaults from [`core-ai-agent-rules.md`](../../_agent/rules/core-ai-agent-rules.md) (concise Upper-B2 English, Table of Contents, working relative links, `kebab-case`, plain-English glossary).
- **Interactive pacing (Project 2):** Execute **one phase at a time**. At the end of each phase, summarize what was built, report measured performance metrics (FPS, frame time, draw calls), and wait for the developer's confirmation before starting the next phase.

---

## 3. Project Constraints & Non-Negotiables

- **Keep root harness untouched:** Never modify [`_agent/`](../../_agent/), [`README.md`](../../README.md), or [`.gitignore`](../../.gitignore) unless explicitly requested by the user or required by an approved spec.
- **Keep `resources/` read-only:** Never create, edit, move, rename, or delete anything inside [`resources/`](../../resources/).
- **Keep all project work in `projects/`:** All deliverables, code, research, and project docs stay inside [`projects/`](../).
- **Naming:** Keep existing user-created project folder names as-is. Use strict `kebab-case` for all new files and folders inside [`projects/`](../), except standard uppercase entry points (`README.md`, `STATE.md`, `PLAN.md`) and names strictly required by frameworks or the Project 2 playbook (`StatsHUD.ts`, `BatchingLab.ts`, `GraphicsAndTextLab.ts`, `PoolAndCullLab.ts`, `BugHuntChallenge.ts`).

---

## 4. Verification & Done Criteria

- Verify all deliverables in [`projects/`](../) against [`PLAN.md`](PLAN.md) and this file, and confirm all relative markdown links resolve cleanly.
- **Project 2 per-phase gate:** After generating or changing code, launch the Vite dev server and use Antigravity's browser subagent to confirm clean rendering, zero console warnings or errors, and measured FPS and draw-call metrics before moving to the next phase.
- Update [`STATE.md`](STATE.md) after every completed milestone.

---

## 5. Tooling & External Integrations

- **Project 2 stack:** Vite, TypeScript, and `pixi.js` (`^8.0.0`).
- **Browser verification:** Antigravity browser subagent for live rendering inspection, console checks, and performance profiling.
- **Official references:** PixiJS v8 Guides and Performance Tips linked in [`cto-said-before-onboarding.md`](../../resources/project2-cto-said-learn-stuff/cto-said-before-onboarding.md).

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **Draw Call** | One command sent from the CPU to the GPU to draw a batch of geometry or textures; fewer draw calls mean faster rendering. |
| **Zero-GC** | Writing update-loop code that creates no new objects per frame so JavaScript Garbage Collection does not pause rendering. |
| **Object Pool** | A reusable list of pre-created objects recycled instead of allocating and destroying objects every frame. |
| **Spec** | Short written plan describing what will be built and how it will be checked before work begins. |
