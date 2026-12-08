# Workspace Customization for `projects/` Layout & Project 2 Setup

Updated all workspace markdown files to match your `projects/` multi-project layout and prepared **Project 2** as the active first focus, without starting implementation yet.

## Table of Contents

- [Summary of Updated Files](#summary-of-updated-files)
- [Notes on Untouched Files & Missing Template Folders](#notes-on-untouched-files--missing-template-folders)
- [Ready for Project 2](#ready-for-project-2)
- [Glossary](#glossary)

---

## Summary of Updated Files

| File | What Changed |
| :--- | :--- |
| [`core-ai-agent-rules.md`](../../../../_agent/rules/core-ai-agent-rules.md) | Replaced `work/` and `work/docs/` paths with `projects/` and `projects/docs/`, documented the `resources/<project>/` to `projects/<project>/` structure, removed broken links to absent `.harness/` / `.gemini/`, and added a new entry in `Rule History`. |
| [`README.md`](../../../../README.md) | Updated the workspace overview, map, and sequence table to show Project 2 first and Project 1 queued, with all `work/` references replaced by `projects/`. |
| [`rules.md`](../../rules.md) | Mapped both projects, added Project 2's strict PixiJS v8 technical rules and interactive single-phase pacing, and set verification and naming rules for `projects/`. |
| [`PLAN.md`](../../PLAN.md) | Replaced template placeholders with the 5-phase PixiJS v8 Mastery Playbook plan for Project 2 plus queued Project 1 planning. |
| [`STATE.md`](../../STATE.md) | Set status to `Ready for Project 2 (Awaiting "Go")`, recorded ingestion of Project 2 resources, and updated the checklist, next step, and changelog. |

---

## Notes on Untouched Files & Missing Template Folders

1. **[`resources/inbox.md`](../../../../resources/inbox.md) left untouched:** Per the strict read-only rule for `resources/`, nothing inside `resources/` was edited. Note that `resources/inbox.md` still mentions `work/docs/` and `.harness/` if you ever want to update it yourself.
2. **`.harness/` and `.gemini/` are absent:** Neither folder exists in the repository root right now, so broken markdown links to them were replaced with plain backtick mentions where relevant.

---

## Ready for Project 2

Everything is aligned and ready. As soon as you say **"go"**, we will start **Project 2 — Phase 1** inside [`projects/project2-cto-said-learn-stuff/`](../../../project2-cto-said-learn-stuff/) following [`start-prompt-PixiJS-v8-Mastery-Agent-Playbook.md`](../../../../resources/project2-cto-said-learn-stuff/start-prompt-PixiJS-v8-Mastery-Agent-Playbook.md) (keeping [`projects/project-1-getting-ready-for-the-job-start/`](../../../project-1-getting-ready-for-the-job-start/) queued until after Project 2).

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **Git Mode** | Setting in [`STATE.md`](../../STATE.md) (`local-only`) that keeps commits local without pushing to any remote. |
| **Harness** | The locked root rules and workspace conventions that keep AI agent work consistent across projects. |
