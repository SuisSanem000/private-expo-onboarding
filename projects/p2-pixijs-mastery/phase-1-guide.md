# Phase 1 Guide — PixiJS v8 Architecture & Live Telemetry

Hands-on walkthrough of **Phase 1** inside [`projects/p2-pixijs-mastery/`](.). Built from [`cto-said-before-onboarding.md`](../../resources/project2-cto-said-learn-stuff/cto-said-before-onboarding.md) and [`start-prompt-PixiJS-v8-Mastery-Agent-Playbook.md`](../../resources/project2-cto-said-learn-stuff/start-prompt-PixiJS-v8-Mastery-Agent-Playbook.md).

## Table of Contents

- [1. What You Built in Phase 1](#1-what-you-built-in-phase-1)
- [2. Why PixiJS v8 Uses Async `app.init()`](#2-why-pixijs-v8-uses-async-appinit)
- [3. PixiJS v7 vs. v8 Quick Cheat Sheet](#3-pixijs-v7-vs-v8-quick-cheat-sheet)
- [4. How to Read Your `StatsHUD`](#4-how-to-read-your-statshud)
- [5. 5-Minute Hands-On Check](#5-5-minute-hands-on-check)
- [Glossary](#glossary)

---

## 1. What You Built in Phase 1

Your sandbox separates bootstrapping, telemetry, and scene logic so each lab (Phases 1–5) swaps in cleanly without memory leaks:

| File | Responsibility | Key v8 Pattern Demonstrated |
| :--- | :--- | :--- |
| [`src/main.ts`](src/main.ts) | Async app bootstrap, resize handling, and scene switching | `new Application()` followed by `await app.init(...)` and `app.canvas` |
| [`src/utils/StatsHUD.ts`](src/utils/StatsHUD.ts) | Live FPS, frame time, draw calls, and JS heap overlay | DOM HUD outside canvas + WebGL draw-call hook at `UPDATE_PRIORITY.UTILITY` |
| [`src/scenes/Scene.ts`](src/scenes/Scene.ts) | Shared `LabScene` contract for all 5 phases | Explicit `init`, `update`, `resize`, and `destroy` lifecycle |
| [`src/scenes/Phase1IntroScene.ts`](src/scenes/Phase1IntroScene.ts) | Starter orbiting vector scene | One shared `GraphicsContext` across 24 nodes + zero-GC typed arrays |

---

## 2. Why PixiJS v8 Uses Async `app.init()`

In PixiJS v7, creating `new Application({ ... })` built a WebGL context synchronously inside the constructor. In **PixiJS v8**, the engine supports both **WebGPU** and **WebGL**, and requesting a WebGPU adapter/device from the browser (`navigator.gpu.requestAdapter()`) is inherently asynchronous.

Because of this:
1. `const app = new Application();` creates an empty shell without a renderer or canvas yet.
2. `await app.init({ ... });` negotiates the GPU backend, builds internal systems, and creates `app.canvas`.
3. Only **after** `await app.init(...)` completes can you append `app.canvas` to the DOM or read `app.renderer`.

---

## 3. PixiJS v7 vs. v8 Quick Cheat Sheet

| Concept | Old PixiJS v7 (Avoid) | Modern PixiJS v8 (Use) | Why It Matters |
| :--- | :--- | :--- | :--- |
| **App Init** | `new Application({ width, height })` | `const app = new Application(); await app.init(...)` | Supports async WebGPU & WebGL initialization |
| **Canvas Element** | `app.view` | `app.canvas` | Clearer standard naming |
| **Vector Shapes** | `g.beginFill(c); g.drawCircle(...); g.endFill();` | `g.circle(...).fill(c)` or shared `GraphicsContext` | Fluent chaining + shared GPU geometry across instances |
| **Static Caching** | `container.cacheAsBitmap = true` | `container.cacheAsTexture(true)` | Explicitly renders container subtree to a reusable GPU texture |
| **Fast Counters** | Mutating `new Text()` every frame | `BitmapText` (pre-baked glyph atlas) | Avoids expensive canvas-to-GPU texture re-uploads per tick |
| **Off-Screen Culling** | Manual bounds checks | `displayObject.cullable = true` | Skips GPU submission for off-screen objects |
| **Cleanup** | Forgetting children/textures | `container.destroy({ children: true, texture: true })` | Prevents GPU memory leaks across scene switches |

---

## 4. How to Read Your `StatsHUD`

- **Renderer (`WebGL2` / `WebGL` / `WebGPU`):** Shows which GPU backend PixiJS selected. Phase 1 requests `preference: 'webgl'` so draw-call counting works directly via WebGL calls.
- **FPS & Frame Time (ms):** At 60 Hz, your total budget per frame is **`16.67 ms`** (`1000 / 60`). Green (`<= 16.7 ms`) means you hit 60 FPS with room to spare; yellow (`<= 25 ms`) or red (`> 25 ms`) warns that CPU or GPU work is dropping frames.
- **Draw Calls:** Every `gl.drawElements` / `gl.drawArrays` call asks the GPU to render a batch. `StatsHUD` listens at `UPDATE_PRIORITY.UTILITY`, which runs right *after* PixiJS finishes rendering the frame, so it captures the exact draw-call count per frame.
- **Why an HTML HUD?** Drawing the stats overlay as plain DOM outside the `<canvas>` keeps PixiJS's own draw-call count pure—you only measure the game scene, not the profiler itself.
- **JS Heap:** Available in Chromium browsers via `performance.memory`. Watch this metric in Phases 3 and 4 to spot garbage-collection spikes.

---

## 5. 5-Minute Hands-On Check

Before moving to Phase 2, try this quick experiment in [`Phase1IntroScene.ts`](src/scenes/Phase1IntroScene.ts):

1. Start the dev server from [`projects/p2-pixijs-mastery/`](.):
   ```bash
   bun run dev
   ```
2. Change `NODE_COUNT` from `24` to `500` in [`Phase1IntroScene.ts`](src/scenes/Phase1IntroScene.ts) and save.
3. Watch `StatsHUD`: because all 500 nodes share **one** `GraphicsContext` and update via pre-allocated `Float32Array`s, notice how low the draw calls and frame time stay.
4. Change `NODE_COUNT` back to `24` when finished.

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **`GraphicsContext`** | Reusable PixiJS v8 vector geometry blueprint that multiple `Graphics` objects can share without duplicating GPU buffers. |
| **Draw Call** | One command sent from CPU to GPU to render a batch; minimizing draw calls is one of the fastest ways to boost game FPS. |
| **Zero-GC** | Writing ticker update code that avoids creating temporary objects (`new Point()`, arrays, closures) so Garbage Collection does not cause frame stutters. |
| **Typed Array (`Float32Array`)** | Fixed-size numeric array stored continuously in memory, ideal for fast position/velocity math with zero allocations per frame. |
