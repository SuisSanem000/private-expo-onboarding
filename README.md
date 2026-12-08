# Private Expo Onboarding — AI Harness Workspace

> **Harness Engineering in one line:** `Agent = Model + Harness`. Root harness files stay **locked** across projects; read-only inputs live in [`resources/`](resources/), and all project implementations and workspace docs live inside [`projects/`](projects/).

## Table of Contents

- [Active Projects & Sequence](#active-projects--sequence)
- [How to Work in This Workspace](#how-to-work-in-this-workspace)
- [Workspace Map](#workspace-map)
- [Locked Harness vs. Project Work](#locked-harness-vs-project-work)
- [Glossary](#glossary)

---

## Active Projects & Sequence

Each project has its read-only inputs in `resources/<project-name>/` and its implementation inside `projects/<project-name>/`:

| Order | Project | Resources (Read-Only) | Implementation Folder | Status |
| :--- | :--- | :--- | :--- | :--- |
| **1st (Active Focus)** | **Project 2 — CTO Onboarding Study** | [`resources/project2-cto-said-learn-stuff/`](resources/project2-cto-said-learn-stuff/) | [`projects/project2-cto-said-learn-stuff/`](projects/project2-cto-said-learn-stuff/) | Ready to start on user "go" via [`start-prompt-PixiJS-v8-Mastery-Agent-Playbook.md`](resources/project2-cto-said-learn-stuff/start-prompt-PixiJS-v8-Mastery-Agent-Playbook.md) |
| **2nd (Queued)** | **Project 1 — Job Start Readiness** | [`resources/project-1-getting-ready-for-the-job-start/`](resources/project-1-getting-ready-for-the-job-start/) | [`projects/project-1-getting-ready-for-the-job-start/`](projects/project-1-getting-ready-for-the-job-start/) | Queued until Project 2 completes or user requests |

---

## How to Work in This Workspace

1. **Start or resume work:** Read [`core-ai-agent-rules.md`](_agent/rules/core-ai-agent-rules.md), [`projects/docs/rules.md`](projects/docs/rules.md), [`projects/docs/STATE.md`](projects/docs/STATE.md), and [`projects/docs/PLAN.md`](projects/docs/PLAN.md).
2. **Start Project 2 first:** Follow [`start-prompt-PixiJS-v8-Mastery-Agent-Playbook.md`](resources/project2-cto-said-learn-stuff/start-prompt-PixiJS-v8-Mastery-Agent-Playbook.md) and [`cto-said-before-onboarding.md`](resources/project2-cto-said-learn-stuff/cto-said-before-onboarding.md) inside [`projects/project2-cto-said-learn-stuff/`](projects/project2-cto-said-learn-stuff/) one phase at a time.
3. **Update from new resources:** When new notes or files are added inside [`resources/`](resources/) (read-only—see [`inbox.md`](resources/inbox.md)), ingest them into [`projects/docs/rules.md`](projects/docs/rules.md), [`projects/docs/PLAN.md`](projects/docs/PLAN.md), and [`projects/docs/STATE.md`](projects/docs/STATE.md).

---

## Workspace Map

```text
private-expo-onboarding/
├── README.md                                       # Locked: human workspace overview
├── .gitignore                                      # Locked: OS, editor, env, log, & cache ignores
├── _agent/                                         # Locked: universal always-on agent rules
│   └── rules/core-ai-agent-rules.md
├── resources/                                      # Read-only: user inputs per project
│   ├── inbox.md
│   ├── project-1-getting-ready-for-the-job-start/  # Position prep, previous projects, interview prep
│   └── project2-cto-said-learn-stuff/              # CTO PixiJS v8 links & mastery start prompt
└── projects/                                       # All project work & shared workspace docs live here
    ├── docs/
    │   ├── STATE.md                                # Living status, Git Mode, checklist, changelog
    │   ├── PLAN.md                                 # Goal, scope, ordered steps, verification
    │   ├── rules.md                                # Project-specific domain rules & tools
    │   └── logs/                                   # Saved full agent responses (YYYYMMDD/NNN-slug.md)
    ├── project-1-getting-ready-for-the-job-start/  # Project 1 implementation (queued)
    └── project2-cto-said-learn-stuff/              # Project 2 implementation (active focus first)
```

*(Note: optional template folders `.harness/` and `.gemini/` are not present in this repository.)*

---

## Locked Harness vs. Project Work

| Layer | Canonical Location | Mutable During Projects? | Purpose |
| :--- | :--- | :--- | :--- |
| **Root Harness** | [`_agent/`](_agent/), [`README.md`](README.md), [`.gitignore`](.gitignore) | **No** *(locked unless explicitly requested or required by spec)* | Universal rules and workspace structure shared across projects |
| **User Inputs** | [`resources/`](resources/) | **No** *(read-only for agents)* | Raw links, docs, and references added by you per project |
| **Project Work & Docs** | [`projects/`](projects/) and [`projects/docs/`](projects/docs/) | **Yes** | Per-project code/deliverables plus shared plans, state, rules, and logs |

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **Harness** | The locked root rules and workspace conventions around an AI model that keep work reliable. |
| **Git Mode** | Setting in [`projects/docs/STATE.md`](projects/docs/STATE.md) controlling whether commits stay local (`local-only`) or push to a remote. |
| **PixiJS v8** | Version 8 of the PixiJS 2D WebGL/WebGPU rendering library used in Project 2. |
