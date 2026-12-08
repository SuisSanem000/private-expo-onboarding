# Project Plan

Active plan for major work inside [`projects/`](../). Update this file and get user approval before executing large tasks.

## Table of Contents

- [Goal](#goal)
- [Scope & Non-Goals](#scope--non-goals)
- [Ordered Steps](#ordered-steps)
- [Verification](#verification)
- [Glossary](#glossary)

---

## Goal

Complete **Project 2** inside [`projects/project2-cto-said-learn-stuff/`](../project2-cto-said-learn-stuff/) by executing the 5-phase PixiJS v8 Mastery & Performance Playbook requested by the CTO, then move to **Project 1** inside [`projects/project-1-getting-ready-for-the-job-start/`](../project-1-getting-ready-for-the-job-start/). Currently awaiting the user's `"go"` to start Project 2 — Phase 1.

---

## Scope & Non-Goals

- **In Scope:**
  - Executing Phases 1–5 of [`start-prompt-PixiJS-v8-Mastery-Agent-Playbook.md`](../../resources/project2-cto-said-learn-stuff/start-prompt-PixiJS-v8-Mastery-Agent-Playbook.md) inside [`projects/project2-cto-said-learn-stuff/`](../project2-cto-said-learn-stuff/), one phase at a time.
  - Verifying each phase in a live browser with console checks and FPS / draw-call measurements.
  - Keeping [`STATE.md`](STATE.md), [`rules.md`](rules.md), and [`logs/`](logs/) up to date.
- **Out of Scope (Non-Goals):**
  - Implementing Project 1 right now (queued until after Project 2 or an explicit user request).
  - Editing anything inside [`resources/`](../../resources/) (strictly read-only).
  - Modifying locked root harness files ([`_agent/`](../../_agent/), [`README.md`](../../README.md), [`.gitignore`](../../.gitignore)) without explicit approval.

---

## Ordered Steps

1. **Project 2 — Phase 1 (Workspace Setup & Live Telemetry HUD):** On user `"go"`, scaffold Vite + TypeScript + `pixi.js` (`^8.0.0`) inside [`projects/project2-cto-said-learn-stuff/`](../project2-cto-said-learn-stuff/) with `src/main.ts`, `src/utils/StatsHUD.ts`, and `src/scenes/`. Verify in browser and pause for review.
2. **Project 2 — Phase 2 (Draw Call Batching & Texture Atlas Lab):** Build `src/scenes/BatchingLab.ts` with 4,000 animated sprites and a live toggle between Mode A (batch-breaker) and Mode B (batched runtime atlas). Measure and compare draw calls and FPS in browser, then pause for review.
3. **Project 2 — Phase 3 (`GraphicsContext`, `BitmapText` & `cacheAsTexture` Lab):** Build `src/scenes/GraphicsAndTextLab.ts` with an unoptimized vs. optimized toggle covering shared `GraphicsContext`, `BitmapText`, and `cacheAsTexture()`. Verify in browser and pause for review.
4. **Project 2 — Phase 4 (Zero-GC Ticker Loops, Culling & Object Pooling):** Build `src/scenes/PoolAndCullLab.ts` with `ObjectPool<T>`, zero-allocation ticker updates, `cullable = true` toggle across 5,000 entities, and explicit `.destroy()` scene cleanup. Verify in browser and pause for review.
5. **Project 2 — Phase 5 (Interactive Code-Review & Bug-Hunt Challenge):** Create `src/scenes/BugHuntChallenge.ts` with 6 intentional PixiJS v8 performance and memory bugs for developer inspection, grading, and refactoring.
6. **Project 1 (Queued — Job Start Readiness):** After Project 2 completes, review [`resources/project-1-getting-ready-for-the-job-start/`](../../resources/project-1-getting-ready-for-the-job-start/) and plan Project 1 deliverables inside [`projects/project-1-getting-ready-for-the-job-start/`](../project-1-getting-ready-for-the-job-start/).

---

## Verification

- Confirm all deliverables exist inside [`projects/`](../) and follow [`rules.md`](rules.md) and [`core-ai-agent-rules.md`](../../_agent/rules/core-ai-agent-rules.md).
- Verify each Project 2 phase in the browser (clean canvas init, zero console errors/warnings, measured FPS and draw calls).
- Confirm all relative markdown links resolve cleanly and [`resources/`](../../resources/) remains untouched.
- Update [`STATE.md`](STATE.md) after every milestone.

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **Batching** | Grouping multiple sprites that share GPU state into a single draw call to keep frame times low. |
| **Culling** | Skipping rendering for objects outside the visible viewport (`cullable = true`). |
