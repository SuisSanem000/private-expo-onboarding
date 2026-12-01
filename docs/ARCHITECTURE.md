# Architecture & Concept Notes — PixiJS v8

> Concept map and mental model for learning PixiJS v8 before onboarding. For the detailed CTO study checklist and optimization rules, see [pixijs-v8-cto-study-guide.md](./study/pixijs-v8-cto-study-guide.md).

---

## Overview

**PixiJS v8** is a 2D rendering engine for the web powered by **WebGPU** (when available) with automatic **WebGL2** fallback. It ships as a single unified package (`pixi.js`) and uses asynchronous setup (`const app = new Application(); await app.init({...});`).

Unlike DOM UI frameworks that react only when elements change, PixiJS drives a continuous real-time frame loop via `requestAnimationFrame`.

---

## Core Render Loop

Every frame runs three ordered phases:

1. **Ticker Callbacks (User Logic):** Calculates `deltaTime` since the previous frame and runs registered update callbacks for movement, input, and state updates.
2. **Scene Graph Update:** Walks down from `app.stage`, cascades parent transforms (`position`, `scale`, `rotation`, `alpha`) to children, updates world matrices and bounds, and runs optional culling.
3. **Render Pass:** Traverses the tree in draw order, batches compatible items, and issues GPU draw calls through the active WebGPU/WebGL2 pipeline.

---

## Key Components & Concepts

- **`Application`:** Convenience wrapper that creates and connects the `Renderer`, `Ticker`, `app.stage` root container, and `app.canvas`.
- **`Renderer`:** Automatically picks WebGPU or WebGL2 and executes GPU draw pipelines.
- **Scene Graph (`Container` + Leaf Nodes):**
  - `Container` is the only node meant to hold children.
  - Leaf nodes (`Sprite`, `Graphics`, `Text`, `Mesh`) draw content and should not contain children in v8.
  - Default draw order follows tree order (painter's algorithm: later children draw on top), configurable via `zIndex`, `sortChildren`, or `RenderLayer`.
- **Texture Lifecycle:**
  $$\text{Image / Canvas / Video} \rightarrow \text{TextureSource (GPU pixel data)} \rightarrow \text{Texture (frame / UV view)} \rightarrow \text{Sprite}$$
- **`RenderGroup`:** Turns a `Container` into a self-contained GPU rendering unit. When its children do not change structurally, moving, scaling, rotating, or fading the group runs on the GPU with near-zero CPU cost.
- **`RenderLayer`:** Decouples global draw order from logical parent transforms (for example, keeping health bars above terrain while still following a character's position).
- **`GCSystem`:** Tracks unused GPU resources (textures, buffers, bind groups) and unloads them after `maxUnusedTime`.

---

## Design Decisions & Performance Boundaries

- **CPU-Bound vs GPU-Bound:**
  - *CPU-bound:* Too many scene-graph nodes, frequent bounds calculations, unguarded hit-testing, rebuilding `Graphics` geometry every frame, or running culling (`cullable = true`) on too many objects.
  - *GPU-bound:* High fill rate, too many draw calls from broken batching, large `Text` re-uploads, expensive `Sprite` masks, or heavy chained `Filters`.
- **What Breaks Batching:**
  - Interleaving different object types (`Sprite` -> `Graphics` -> `Sprite`).
  - Switching blend modes mid-sequence.
  - Exceeding hardware texture-slot limits (~16 textures per batch).
  - Applying masks or post-processing filters.
- **GPU Memory Ownership:**
  - JavaScript garbage collection does not immediately free GPU textures. Release unused resources explicitly with `.destroy(...)` or `texture.source.unload()`, and stagger bulk texture destruction to avoid frame stutters.

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **Batching** | Grouping compatible objects into one GPU instruction to minimize draw calls. |
| **`cacheAsTexture`** | v8 replacement for `cacheAsBitmap`; snapshots a static `Container` subtree into one texture. |
| **Culling** | Skipping off-screen objects before drawing (`cullable = true`, `cullArea`, `Culler`). |
| **`deltaTime`** | Normalized elapsed frame time provided by `Ticker` so animations stay speed-consistent across refresh rates. |
| **Draw Call** | One render command sent from the CPU to the GPU. |
| **`GCSystem`** | PixiJS's automatic GPU resource garbage collector for idle textures and buffers. |
| **Hit Testing / `hitArea`** | Checking whether a pointer event hits an object; setting a simple `Rectangle` `hitArea` avoids costly geometry checks. |
| **Leaf Node** | A renderable object (`Sprite`, `Graphics`, `Text`, `Mesh`) that draws pixels and does not hold child nodes in v8. |
| **`RenderGroup`** | A `Container` subtree whose render instructions are cached on the GPU for fast whole-group transforms. |
| **`RenderLayer`** | A render-order layer that draws attached objects together independent of their transform parent. |
| **Scene Graph** | Hierarchical parent-child tree of `Container`s and renderable objects rooted at `app.stage`. |
| **Scissor Rect** | Fastest GPU mask type; clips rendering to an axis-aligned rectangle. |
| **Spritesheet** | One packed texture atlas holding multiple sub-images to cut texture switches and keep batches intact. |
| **Stencil Buffer** | Offscreen GPU buffer used by `Graphics` masks to clip arbitrary vector shapes. |
| **`TextureSource`** | v8 replacement for `BaseTexture`; holds the underlying GPU pixel source shared by `Texture` views. |
