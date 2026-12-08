# Project State

Living status, version-control mode, and changelog for this workspace. All project work and workspace docs live inside [`projects/`](../).

## Table of Contents

- [Current Status](#current-status)
- [Checklist](#checklist)
- [Blockers & Next Step](#blockers--next-step)
- [Ingested Resources & Changelog](#ingested-resources--changelog)
- [Glossary](#glossary)

---

## Current Status

- **Status:** `Project 1 Complete; Project 2 Phase 1 Built (Awaiting Phase 2)`
- **Active Project:** [`p1-job-prep`](../p1-job-prep/) *(Complete)* & [`p2-pixijs-mastery`](../p2-pixijs-mastery/) *(Phase 2 Next)*
- **Git Mode:** `local-only` *(options: `local-only` | `private-remote` | `public-deliverable`)*
- **Last Updated:** `2026-12-08`

---

## Checklist

- [x] Customize harness docs from `work/` to `projects/` and map Project 1 and Project 2
- [x] Rename project folders to [`p1-job-prep`](../p1-job-prep/) and [`p2-pixijs-mastery`](../p2-pixijs-mastery/)
- [x] Ingest Project 2 resources (`cto-said-before-onboarding.md` and `start-prompt-PixiJS-v8-Mastery-Agent-Playbook.md`)
- [x] Scaffold Project 2 — Phase 1 (`pixi.js@8.23.0`, `StatsHUD`, `Phase1IntroScene`, [`phase-1-guide.md`](../p2-pixijs-mastery/phase-1-guide.md)), pass `typecheck` & `build`, and start Vite dev server
- [ ] Verify Project 2 — Phase 1 in browser (`http://localhost:5173/`) and confirm readiness for Phase 2
- [ ] Complete Project 2 Phases 2–5 inside [`projects/p2-pixijs-mastery/`](../p2-pixijs-mastery/)
- [x] Implement Project 1 inside [`projects/p1-job-prep/`](../p1-job-prep/) (6 topic folders, 11 guides + [`README.md`](../p1-job-prep/README.md))

---

## Blockers & Next Step

- **Blockers:** Automated browser verification via Antigravity's browser subagent could not run because the `chrome_devtools` MCP server requires `npx` on `PATH` (currently absent; only `bun` / `bunx` are installed). TypeScript typechecking, production Vite build, and live Vite dev server startup all succeeded.
- **Next Step:** Open `http://localhost:5173/` (dev server already running) to inspect Phase 1 and `StatsHUD`, try [`phase-1-guide.md`](../p2-pixijs-mastery/phase-1-guide.md), and confirm when you are ready for **Phase 2 (`BatchingLab.ts`)**. *(Optional: install Node.js/`npx` if you want automated browser verification in Phases 2–5.)*

---

## Ingested Resources & Changelog

| Date | Resource(s) / Milestone | Files Updated | Summary |
| :--- | :--- | :--- | :--- |
| `2026-12-08` | Customized workspace for `projects/` layout & ingested [`cto-said-before-onboarding.md`](../../resources/project2-cto-said-learn-stuff/cto-said-before-onboarding.md) + [`start-prompt-PixiJS-v8-Mastery-Agent-Playbook.md`](../../resources/project2-cto-said-learn-stuff/start-prompt-PixiJS-v8-Mastery-Agent-Playbook.md) | [`README.md`](../../README.md), [`core-ai-agent-rules.md`](../../_agent/rules/core-ai-agent-rules.md), [`rules.md`](rules.md), [`PLAN.md`](PLAN.md), [`STATE.md`](STATE.md) | Switched harness docs from `work/` to `projects/`, mapped Project 1 & Project 2, removed broken links to absent `.harness/` / `.gemini/`, and prepared Project 2 Phase 1. |
| `2026-12-08` | Renamed project folders & built Project 2 — Phase 1 | [`README.md`](../../README.md), [`rules.md`](rules.md), [`PLAN.md`](PLAN.md), [`STATE.md`](STATE.md), [`p2-pixijs-mastery/`](../p2-pixijs-mastery/) | Renamed project folders to `p1-job-prep` and `p2-pixijs-mastery`, scaffolded PixiJS `8.23.0` + TypeScript + Vite Phase 1 lab with `StatsHUD`, `Phase1IntroScene`, and `phase-1-guide.md`; verified `typecheck` + `build` and started dev server on port `5173`. |
| `2026-12-08` | Ingested EXCO job resources & implemented Project 1 | [`p1-job-prep/README.md`](../p1-job-prep/README.md), [`STATE.md`](STATE.md), [`PLAN.md`](PLAN.md) | Built complete topic-separated EXCO job-start study library (6 folders, 11 concise guides + master `README.md`) inside [`p1-job-prep/`](../p1-job-prep/) on feature branch `feat/p1-job-prep-docs`. |

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **Git Mode** | Rule controlling whether commits stay local (`local-only`), push to a private repo (`private-remote`), or push clean public files (`public-deliverable`). |
| **Ingest** | Read new files in [`resources/`](../../resources/) and turn useful facts or rules into structured updates inside [`projects/docs/`](.). |
| **MCP** | Model Context Protocol — standard bridge connecting external tools (such as `chrome_devtools`) to the AI agent. |
