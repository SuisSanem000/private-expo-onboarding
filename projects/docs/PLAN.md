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

Complete **Project 1** ([`projects/p1-job-prep/`](../p1-job-prep/), now done) and **Project 2** ([`projects/p2-pixijs-mastery/`](../p2-pixijs-mastery/), Phases 1–5 of the PixiJS v8 Mastery & Performance Playbook). Phase 1 of Project 2 is built and awaiting confirmation for Phase 2.

---

## Scope & Non-Goals

- **In Scope:**
  - Executing Phases 1–5 of [`start-prompt-PixiJS-v8-Mastery-Agent-Playbook.md`](../../resources/project2-cto-said-learn-stuff/start-prompt-PixiJS-v8-Mastery-Agent-Playbook.md) inside [`projects/p2-pixijs-mastery/`](../p2-pixijs-mastery/), one phase at a time.
  - Delivering Project 1 study guides inside [`projects/p1-job-prep/`](../p1-job-prep/).
  - Keeping [`STATE.md`](STATE.md), [`rules.md`](rules.md), and [`logs/`](logs/) up to date.
- **Out of Scope (Non-Goals):**
  - Editing anything inside [`resources/`](../../resources/) (strictly read-only).
  - Modifying locked root harness files ([`_agent/`](../../_agent/), [`README.md`](../../README.md), [`.gitignore`](../../.gitignore)) without explicit approval.

---

## Ordered Steps

1. **Project 1 (Done — Job Start Readiness):** Delivered complete EXCO Game Studio preparation library (6 topic folders, 11 guides + [`README.md`](../p1-job-prep/README.md)) inside [`projects/p1-job-prep/`](../p1-job-prep/).
2. **Project 2 — Phase 1 (Done — Workspace Setup & Live Telemetry HUD):** Scaffolded Vite + TypeScript + `pixi.js` (`8.23.0`) inside [`projects/p2-pixijs-mastery/`](../p2-pixijs-mastery/) with `src/main.ts`, `src/utils/StatsHUD.ts`, `Phase1IntroScene.ts`, and `phase-1-guide.md`.
3. **Project 2 — Phase 2 (Next — Draw Call Batching & Texture Atlas Lab):** Build `src/scenes/BatchingLab.ts` with 4,000 animated sprites and a live toggle between Mode A (batch-breaker) and Mode B (batched runtime atlas). Measure and compare draw calls and FPS, then pause for review.
4. **Project 2 — Phase 3 (`GraphicsContext`, `BitmapText` & `cacheAsTexture` Lab):** Build `src/scenes/GraphicsAndTextLab.ts` with an unoptimized vs. optimized toggle covering shared `GraphicsContext`, `BitmapText`, and `cacheAsTexture()`. Pause for review.
5. **Project 2 — Phase 4 (Zero-GC Ticker Loops, Culling & Object Pooling):** Build `src/scenes/PoolAndCullLab.ts` with `ObjectPool<T>`, zero-allocation ticker updates, `cullable = true` toggle across 5,000 entities, and explicit `.destroy()` scene cleanup. Pause for review.
6. **Project 2 — Phase 5 (Interactive Code-Review & Bug-Hunt Challenge):** Create `src/scenes/BugHuntChallenge.ts` with 6 intentional PixiJS v8 performance and memory bugs for developer inspection, grading, and refactoring.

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
