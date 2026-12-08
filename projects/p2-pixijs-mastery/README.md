# PixiJS v8 Mastery & Performance — Study Library

Topic-separated **PixiJS v8** study guides built from **Serhii's** onboarding resources ([`cto-said-before-onboarding.md`](../../resources/project2-cto-said-learn-stuff/cto-said-before-onboarding.md) and [`start-prompt-PixiJS-v8-Mastery-Agent-Playbook.md`](../../resources/project2-cto-said-learn-stuff/start-prompt-PixiJS-v8-Mastery-Agent-Playbook.md)) so you can read and master every concept before building code labs.

## Table of Contents

- [1. Study Goal & Scope](#1-study-goal--scope)
- [2. Study Map & Reading Order](#2-study-map--reading-order)
- [3. Connection to Your EXCO Job Prep (Project 1)](#3-connection-to-your-exco-job-prep-project-1)
- [Glossary](#glossary)

---

## 1. Study Goal & Scope

- **Focus:** Master official **PixiJS `^8.0.0`** architecture and the **PixiJS v8 Performance Tips** that keep slot games running at a smooth `60 FPS` on both mobile and desktop.
- **Format:** Reading-first `.md` guides organized into 5 topic folders (`9` guides + this hub). Once you finish reading, you can ask to build hands-on Vite/TypeScript coding labs whenever you are ready.

---

## 2. Study Map & Reading Order

Read in order (`1` through `9`), or jump straight to any folder:

| Order | Topic Folder & Guide | Core Concepts Covered | Est. Time |
| :---: | :--- | :--- | :---: |
| **1** | [`async-init-and-v7-to-v8-migration.md`](01-v8-architecture-and-setup/async-init-and-v7-to-v8-migration.md) | `await app.init()`, WebGPU vs. WebGL2, `app.canvas`, v7 → v8 table | 6 min |
| **2** | [`scene-graph-ticker-and-lifecycle.md`](01-v8-architecture-and-setup/scene-graph-ticker-and-lifecycle.md) | Stage & `Container` tree, `app.ticker` (`deltaMS`, priorities), scene lifecycle | 6 min |
| **3** | [`draw-call-batching-and-state-breaks.md`](02-rendering-and-draw-call-batching/draw-call-batching-and-state-breaks.md) | 16-texture batch limit, what flushes GPU batches (`blendMode`, `filters`, `mask`) | 8 min |
| **4** | [`texture-atlases-and-asset-management.md`](02-rendering-and-draw-call-batching/texture-atlases-and-asset-management.md) | `Assets.load()`, packed WebP/PNG atlases, mipmaps, VRAM budgeting | 7 min |
| **5** | [`graphics-context-and-v8-vectors.md`](03-graphics-text-and-caching/graphics-context-and-v8-vectors.md) | Shared `GraphicsContext`, v8 fluent vector chaining, avoiding redraws | 6 min |
| **6** | [`bitmap-text-and-cache-as-texture.md`](03-graphics-text-and-caching/bitmap-text-and-cache-as-texture.md) | `BitmapText` vs. `Text` vs. `HTMLText`, `cacheAsTexture(true)` for static UI | 7 min |
| **7** | [`zero-gc-ticker-and-object-pooling.md`](04-memory-culling-and-zero-gc/zero-gc-ticker-and-object-pooling.md) | Eliminating GC spikes in `app.ticker`, typed arrays, `ObjectPool<T>` | 7 min |
| **8** | [`culling-and-gpu-cleanup.md`](04-memory-culling-and-zero-gc/culling-and-gpu-cleanup.md) | `cullable = true` off-screen skipping, `.destroy({ children: true, texture: true })` | 6 min |
| **9** | [`performance-profiling-and-bug-hunt-guide.md`](05-profiling-and-bug-hunt-review/performance-profiling-and-bug-hunt-guide.md) | Frame budget (`16.67 ms`), draw-call telemetry, 6 realistic bug-hunt traps | 10 min |

---

## 3. Connection to Your EXCO Job Prep (Project 1)

Pair these technical guides with your studio & domain preparation in [`projects/p1-job-prep/README.md`](../p1-job-prep/README.md) (especially [`pixijs-v8-rendering-and-performance.md`](../p1-job-prep/03-pixijs-and-animation-craft/pixijs-v8-rendering-and-performance.md)).

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **Draw Call** | One CPU-to-GPU command to render a batch of sprites or shapes; fewer draw calls mean higher FPS. |
| **Zero-GC** | Writing per-frame code that allocates zero new objects so JavaScript Garbage Collection does not pause rendering. |
| **WebGPU / WebGL2** | Modern browser graphics APIs used by PixiJS v8 to render 2D scenes on the GPU. |
