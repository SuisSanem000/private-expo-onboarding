# Project Folders Renamed & Project 2 Phase 1 Built

Renamed both project folders inside [`projects/`](../../../) to short `kebab-case` names, updated all workspace docs, and completed the **Project 2 — Phase 1** PixiJS v8 sandbox and teaching guide inside [`projects/p2-pixijs-mastery/`](../../../p2-pixijs-mastery/).

## Table of Contents

- [1. Project Folder Rename Summary](#1-project-folder-rename-summary)
- [2. Project 2 — Phase 1 Deliverables](#2-project-2--phase-1-deliverables)
- [3. Verification Status (Honest Report)](#3-verification-status-honest-report)
- [4. Key Phase 1 Teaching Takeaways](#4-key-phase-1-teaching-takeaways)
- [5. Next Step](#5-next-step)
- [Glossary](#glossary)

---

## 1. Project Folder Rename Summary

| Project | Old Folder Name | New Folder Name | Resources Folder (Read-Only, Unchanged) |
| :--- | :--- | :--- | :--- |
| **Project 1** *(queued)* | `project-1-getting-ready-for-the-job-start` | [`p1-job-prep`](../../../p1-job-prep/) | [`resources/project-1-getting-ready-for-the-job-start/`](../../../../resources/project-1-getting-ready-for-the-job-start/) |
| **Project 2** *(active)* | `project2-cto-said-learn-stuff` | [`p2-pixijs-mastery`](../../../p2-pixijs-mastery/) | [`resources/project2-cto-said-learn-stuff/`](../../../../resources/project2-cto-said-learn-stuff/) |

- Updated all references in [`README.md`](../../../../README.md), [`rules.md`](../../rules.md), [`PLAN.md`](../../PLAN.md), [`STATE.md`](../../STATE.md), and [`001-customize-projects-structure-and-docs.md`](001-customize-projects-structure-and-docs.md) (committed locally in `0364a66`).
- Left [`resources/`](../../../../resources/) untouched per the strict read-only rule.

---

## 2. Project 2 — Phase 1 Deliverables

All Phase 1 files live inside [`projects/p2-pixijs-mastery/`](../../../p2-pixijs-mastery/):

| Deliverable | Purpose |
| :--- | :--- |
| [`package.json`](../../../p2-pixijs-mastery/package.json) & [`tsconfig.json`](../../../p2-pixijs-mastery/tsconfig.json) | Vite + strict TypeScript setup with `pixi.js@8.23.0` installed via Bun |
| [`vite.config.ts`](../../../p2-pixijs-mastery/vite.config.ts) & [`index.html`](../../../p2-pixijs-mastery/index.html) | Full-viewport dark-slate host shell on port `5173` |
| [`src/main.ts`](../../../p2-pixijs-mastery/src/main.ts) | Async `new Application()` + `await app.init(...)`, mounts `app.canvas`, logs `[PixiJS v8]` renderer info, and hosts scenes cleanly |
| [`src/utils/StatsHUD.ts`](../../../p2-pixijs-mastery/src/utils/StatsHUD.ts) | Lightweight DOM telemetry overlay (Renderer, FPS, Frame Time, WebGL Draw Calls, JS Heap) adding zero GPU draw calls |
| [`src/scenes/Scene.ts`](../../../p2-pixijs-mastery/src/scenes/Scene.ts) | Shared `LabScene` interface (`init`, `update`, `resize`, `destroy`) for Phases 1–5 |
| [`src/scenes/Phase1IntroScene.ts`](../../../p2-pixijs-mastery/src/scenes/Phase1IntroScene.ts) | 24 orbiting vector nodes sharing one `GraphicsContext`, updated via pre-allocated `Float32Array`s with zero per-frame allocations |
| [`phase-1-guide.md`](../../../p2-pixijs-mastery/phase-1-guide.md) | Concise learning guide covering v8 async init, a v7-vs-v8 cheat sheet, how `StatsHUD` works, and a 5-minute experiment |

---

## 3. Verification Status (Honest Report)

- **Verified (Passed):**
  - `bun add pixi.js` installed **`pixi.js@8.23.0`**; `bun add -d typescript vite` installed `typescript@7.0.2` and `vite@8.4.2`.
  - `bun run typecheck` (`tsc --noEmit`) passed with **0 errors**.
  - `bun run build` succeeded cleanly in `272ms`.
  - Vite dev server (`bun run dev -- --port 5173 --strictPort`) is **currently running live** at `http://localhost:5173/`.
- **Blocked (Not Verified Automatically):**
  - Automated browser verification via Antigravity's browser subagent failed because the `chrome_devtools` MCP server could not start: `"npx" is not installed or not on PATH` (only `bun` and `bunx` are installed on this machine).
  - Because the live browser check could not run, no live FPS or draw-call measurements are reported here.
- **How to Inspect Right Now:**
  1. Open `http://localhost:5173/` in Chrome or your preferred browser (the dev server is already running).
  2. Check the top-left **`PIXI v8 TELEMETRY`** panel (Renderer, FPS, Frame Time, Draw Calls, JS Heap) and open DevTools Console to confirm the `[PixiJS v8]` log and zero errors.
  3. *(Optional)* Installing Node.js so `npx` is on `PATH` will enable automated browser inspection for Phases 2–5.

---

## 4. Key Phase 1 Teaching Takeaways

- **Async `app.init()` replaces synchronous v7 construction:** PixiJS v8 supports both WebGPU and WebGL, and negotiating a WebGPU adapter is async—so you always create `new Application()` first, `await app.init(...)`, and then mount `app.canvas` (never `app.view`).
- **One `GraphicsContext`, many instances:** [`Phase1IntroScene.ts`](../../../p2-pixijs-mastery/src/scenes/Phase1IntroScene.ts) builds the node circle geometry once in a shared `GraphicsContext` and passes it to all 24 `Graphics` instances instead of rebuilding geometry 24 times.
- **Zero-GC ticker loops:** Positions and speeds live in pre-allocated `Float32Array` buffers so `update(deltaMS)` creates zero temporary objects per frame.
- Read [`phase-1-guide.md`](../../../p2-pixijs-mastery/phase-1-guide.md) for the full v7-vs-v8 cheat sheet and the 5-minute `NODE_COUNT` experiment.

---

## 5. Next Step

Please open `http://localhost:5173/` and check [`phase-1-guide.md`](../../../p2-pixijs-mastery/phase-1-guide.md). Tell me when you want to inspect or tweak anything in Phase 1, or say **"ready for Phase 2"** to build **`BatchingLab.ts`** (4,000 animated sprites comparing batch-breakers vs. a batched runtime texture atlas).

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **`GraphicsContext`** | Reusable PixiJS v8 vector shape definition shared by multiple `Graphics` objects without duplicating geometry buffers. |
| **Draw Call** | One CPU-to-GPU command to render a batch of sprites or shapes; keeping draw calls low keeps FPS high. |
| **Zero-GC** | Update-loop code that allocates no objects per frame so JavaScript Garbage Collection does not cause stutters. |
