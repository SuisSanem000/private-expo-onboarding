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

- **Status:** `Projects 1 & 2 Study Libraries Complete (Docs-Only First)`
- **Active Project:** [`p1-job-prep`](../p1-job-prep/) & [`p2-pixijs-mastery`](../p2-pixijs-mastery/) *(both `.md`-only study libraries)*
- **Git Mode:** `private-remote` *(options: `local-only` | `private-remote` | `public-deliverable`)*
- **Last Updated:** `2026-12-08`

---

## Checklist

- [x] Customize harness docs from `work/` to `projects/` and map Project 1 and Project 2
- [x] Rename project folders to [`p1-job-prep`](../p1-job-prep/) and [`p2-pixijs-mastery`](../p2-pixijs-mastery/)
- [x] Enable feature-branch + PR workflow via `gh pr create` (`Git Mode: private-remote`)
- [x] Implement Project 1 as `.md`-only study library inside [`projects/p1-job-prep/`](../p1-job-prep/) (`6` folders, `11` guides + [`README.md`](../p1-job-prep/README.md))
- [x] Convert Project 2 to `.md`-only study library inside [`projects/p2-pixijs-mastery/`](../p2-pixijs-mastery/) (`5` folders, `9` guides + [`README.md`](../p2-pixijs-mastery/README.md))
- [ ] Read through both study libraries and decide if/when to build hands-on code implementations

---

## Blockers & Next Step

- **Blockers:** None
- **Next Step:** Read [`projects/p2-pixijs-mastery/README.md`](../p2-pixijs-mastery/README.md) and [`projects/p1-job-prep/README.md`](../p1-job-prep/README.md) in order, and let me know whenever you want to implement hands-on code labs after studying.

---

## Ingested Resources & Changelog

| Date | Resource(s) / Milestone | Files Updated | Summary |
| :--- | :--- | :--- | :--- |
| `2026-12-08` | Customized workspace for `projects/` layout & ingested [`cto-said-before-onboarding.md`](../../resources/project2-cto-said-learn-stuff/cto-said-before-onboarding.md) + [`start-prompt-PixiJS-v8-Mastery-Agent-Playbook.md`](../../resources/project2-cto-said-learn-stuff/start-prompt-PixiJS-v8-Mastery-Agent-Playbook.md) | [`README.md`](../../README.md), [`core-ai-agent-rules.md`](../../_agent/rules/core-ai-agent-rules.md), [`rules.md`](rules.md), [`PLAN.md`](PLAN.md), [`STATE.md`](STATE.md) | Switched harness docs from `work/` to `projects/`, mapped Project 1 & Project 2, and prepared workspace docs. |
| `2026-12-08` | Renamed project folders & built Project 2 Phase 1 prototype | [`README.md`](../../README.md), [`rules.md`](rules.md), [`PLAN.md`](PLAN.md), [`STATE.md`](STATE.md) | Renamed project folders to `p1-job-prep` and `p2-pixijs-mastery` and tested initial Phase 1 code scaffold. |
| `2026-12-08` | Ingested EXCO job resources & implemented Project 1 | [`p1-job-prep/README.md`](../p1-job-prep/README.md), [`STATE.md`](STATE.md), [`PLAN.md`](PLAN.md) | Built complete topic-separated EXCO job-start study library (`6` folders, `11` guides + `README.md`) inside [`p1-job-prep/`](../p1-job-prep/). |
| `2026-12-08` | Converted Project 2 to `.md`-only & enabled PR workflow | [`p2-pixijs-mastery/README.md`](../p2-pixijs-mastery/README.md), [`p1-job-prep/`](../p1-job-prep/), [`STATE.md`](STATE.md), [`PLAN.md`](PLAN.md), [`rules.md`](rules.md) | Removed code scaffold from `p2-pixijs-mastery/`, built `5`-folder `.md`-only PixiJS v8 study library (`9` guides + `README.md`), switched `Git Mode` to `private-remote`, and opened a PR via `gh pr create`. |

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **Git Mode** | Rule controlling whether commits stay local (`local-only`), push on feature branches with PRs (`private-remote`), or push clean public files (`public-deliverable`). |
| **Ingest** | Read new files in [`resources/`](../../resources/) and turn useful facts or rules into structured updates inside [`projects/docs/`](.). |
| **PR (Pull Request)** | GitHub review request merging a feature branch (`feat/...` or `fix/...`) into `main`. |
