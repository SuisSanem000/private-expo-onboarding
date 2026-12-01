# Architecture & Concept Notes — PixiJS v8

Mental model for PixiJS v8 based on [cto-said-before-onboarding.md](../resources/cto-said-before-onboarding.md) and the official PixiJS 8.x guides. See [pixijs-v8-onboarding-guide.md](./pixijs-v8-onboarding-guide.md) for the full topic summary and [PLAN.md](./PLAN.md) for the study roadmap.

---

## Overview

- **What PixiJS v8 is:** An open-source, GPU-accelerated 2D rendering engine for browsers and desktop/mobile wrappers (Tauri, Electron) using WebGL and optionally WebGPU, with a Canvas fallback.
- **v8 Packaging & Init:** Unified into a single `pixi.js` package (replacing separate `@pixi/*` packages) with asynchronous startup (`await app.init(...)`).
- **Modular Core:** Every major subsystem (assets, renderers, application plugins, environment detection) is wired through a unified extension registry (`ExtensionType.*`).

---

## Key Components & Mental Model

| Component | Role in PixiJS v8 | Why It Matters for Onboarding |
| :--- | :--- | :--- |
| `Application` | Convenience wrapper that creates a `Renderer`, root `stage` (`Container`), and `Ticker`. | Uses async `await app.init(options)` in v8; options like `backgroundAlpha: 1` and `antialias: false` affect low-end mobile speed. |
| `Renderer` | Draws the scene graph via WebGPU, WebGL, or Canvas using modular systems and `RenderPipe`s. | Auto-selects WebGPU/WebGL; batching and state switches happen here. |
| `Container` & Scene Graph | Tree of display nodes (`Sprite`, `Graphics`, `Text`, `Mesh`, `ParticleContainer`). | Parent transforms (position, scale, rotation, alpha) cascade down to children; scene structure directly drives batching. |
| `RenderGroup` | Marks a `Container` subtree as a self-contained GPU rendering unit. | Lets you move, scale, rotate, or fade large stable subtrees on the GPU with near-zero CPU matrix recalculation. |
| `RenderLayer` | Decouples visual draw order from the logical parent-child tree. | Lets objects (e.g., health bars, overlays) inherit logical transforms while drawing in a top layer. |
| `Assets` | Async loader, resolver, and cache manager (`Assets.load`, `Assets.unload`). | Manages spritesheets, `@0.5x` low-res variants, and explicit unloading. |
| `Ticker` | `requestAnimationFrame`-synced clock driving frame updates. | Runs game/UI update logic each frame; heavy per-frame work here causes CPU bottlenecks. |
| `Events` | Federated pointer, mouse, and touch hit-testing system (`eventMode`, `interactiveChildren`, `hitArea`). | Crawling deep trees on pointer move burns CPU unless restricted. |
| `Filters` & `Masks` | Post-processing shader effects (`Filters`) and visibility clipping (`Masks`). | Filters allocate offscreen textures; mask cost varies sharply by type (scissor rect vs. stencil vs. filter). |
| `GCSystem` / `RenderableGCSystem` | Automatic GPU memory garbage collector for unused textures, buffers, and geometry. | Prevents GPU memory leaks, complemented by manual `.destroy()` and `texture.source.unload()`. |
| `Extensions` | Plugin metadata system (`ExtensionType.*`) powering loaders, render pipes, and app lifecycle hooks. | Explains how PixiJS stays tree-shakeable and extensible. |

---

## How a Frame Renders (Performance Mental Model)

Understanding this pipeline explains nearly every tip in CTO Serhii's priority guide:

```text
Ticker update (CPU)
  -> Scene Graph transform pass (skipped inside GPU-moved RenderGroups)
  -> Culling check (disabled by default; enable with cullable = true only if GPU-bound)
  -> Batching by: [Object Type] + [Texture Slot (up to 16)] + [Blend Mode]
  -> GPU Draw Calls (sprites, small graphics <= 100 pts, cached containers, ParticleContainer)
  -> Masking & Filter Passes (scissor rect -> stencil buffer -> offscreen render textures)
  -> Periodic Texture/Resource GC (or manual staggered unload/destroy)
```

- **Why batch breaks hurt:** Alternating `Sprite / Graphics / Sprite / Graphics` or `Screen / Normal / Screen / Normal` blend modes splits one batch into multiple GPU draw calls, raising CPU/driver overhead.
- **CPU-bound vs. GPU-bound:**
  - *CPU-bound:* Too many deep transform updates, recursive hit-testing (`Events`), per-frame `Text` canvas redraws, complex `Graphics` rebuilds, or enabling culling when CPU is already busy.
  - *GPU-bound:* Too many offscreen `Filters`, `Sprite` masks, un-culled off-screen pixels, huge un-atlased textures, or high-resolution `Text`.

---

## Design Decisions & Workspace Boundaries

- **Learning-first track:** This repository is currently focused on structured onboarding notes and mental models; no application code is written until [PLAN.md](./PLAN.md) is approved.
- **Read-only `resources/`:** Source files under `resources/` are never modified; derived guides and logs live under `docs/`.
- **State tracking:** Every resource drop and study milestone updates [STATE.md](./STATE.md).

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **Draw Call** | One command sent from the CPU to the GPU asking it to draw a batch of geometry. Fewer draw calls usually mean higher FPS. |
| **Batching** | Grouping compatible objects (same type, same blend mode, up to 16 textures) into a single draw call. |
| **Spritesheet (Texture Atlas)** | One larger image packing many smaller sprites together with a JSON coordinate map, avoiding texture swaps. |
| **CPU-Bound vs. GPU-Bound** | Whether frame time is limited by JavaScript/tree logic on the CPU or pixel/shader/memory work on the GPU. |
| **Culling** | Skipping draw work for objects outside the visible viewport (`cullable = true` or `Culler.shared.cull`). Saves GPU work at a small CPU bounds-check cost. |
| **Scene Graph** | The parent-child tree of `Container`s and display objects rooted at `app.stage`. |
| **Render Group** | A `Container` subtree compiled into its own GPU unit so transforming the group does not walk children on the CPU. |
| **Render Layer** | A draw-order bucket that lets an object stay logically parented to one node while rendering in another layer's stack order. |
| **Scissor Rect** | Hardware GPU clipping along an axis-aligned rectangle; the fastest mask method. |
| **Stencil Buffer** | A per-pixel GPU mask buffer used by vector `Graphics` masks (faster than sprite filters, slower than scissor rects). |
| **Blend Mode** | Formula controlling how drawn pixels combine with background pixels (e.g., `normal`, `screen`); switching it breaks batches. |
| **Filter Area** | Explicit `Rectangle` bounds on a filtered container so PixiJS skips measuring children each frame. |
| **Texture Source (`TextureSource`)** | PixiJS v8 replacement for `BaseTexture`; holds the underlying GPU image/canvas/video resource and supports `.unload()`. |
| **Bitmap Text (`BitmapText`)** | Text rendered from a pre-generated character atlas (sprites) rather than redrawing a 2D canvas on every text change. |
| **Power-of-Two Texture** | A texture whose width and height are powers of 2 (e.g., 512, 1024, 2048); padding full-screen filters can force allocation into the next larger tier. |
| **Render Bundle (WebGPU)** | A pre-recorded sequence of WebGPU draw commands (`beginBundle`/`endBundle`/`executeBundle`) replayed with minimal CPU cost. |
| **Transient Render Texture (WebGPU)** | An antialiased render texture (`transient: true`) whose multisample buffers are discarded after one pass instead of written back to memory. |
| **Hit Area (`hitArea`)** | A fixed geometric shape (e.g., `Rectangle`) used for pointer hit-testing instead of checking every child object recursively. |
