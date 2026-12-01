# PixiJS v8 — CTO Onboarding Study Guide

> **Source:** [cto-said-before-onboarding.md](../../resources/cto-said-before-onboarding.md) (CTO Serhii)  
> **Related Docs:** [PLAN.md](../PLAN.md) · [ARCHITECTURE.md](../ARCHITECTURE.md) · [STATE.md](../STATE.md)

---

## 1. CTO Priority Breakdown

Line 8 of [cto-said-before-onboarding.md](../../resources/cto-said-before-onboarding.md) has a chat paste artifact that merges the intro URL with link-preview text. Two distinct official PixiJS v8 guides are referenced:

| Priority | Scope | Official Link | Why It Matters |
| :--- | :--- | :--- | :--- |
| **#1 (Specific Focus)** | Performance optimization & GPU/CPU habits | [Performance Tips](https://pixijs.com/8.x/guides/concepts/performance-tips) | Frame drops, broken batching, and GPU memory leaks are expensive to fix late. Good scene-graph habits start on Day 1. |
| **#2 (General Foundation)** | Full PixiJS v8 architecture & APIs | [Getting Started / Intro](https://pixijs.com/8.x/guides/getting-started/intro) | PixiJS v8 changed package structure, async init, `Graphics`, `TextureSource`, and `RenderGroup` patterns from v7. |

---

## 2. Priority #1 — Performance Tips Master Summary

> **Golden Rule:** Profile first. PixiJS v8 handles large scenes well by default. Always check whether a bottleneck is **CPU-bound** (JS logic, bounds calculation, hit-testing) or **GPU-bound** (fill rate, shaders, texture uploads, draw calls) before optimizing.

### General, Batching & Draw Order
- **Keep the scene graph lean:** Fewer nodes mean faster tree traversal and transform updates.
- **Group similar object types to preserve batching:** Alternating object types breaks batches and adds draw calls:
  - *Slow (4 draw calls):* `Sprite -> Graphics -> Sprite -> Graphics`
  - *Fast (2 draw calls):* `Sprite -> Sprite -> Graphics -> Graphics`
- **Low-end device renderer flags:** On older mobile devices, initialize with `backgroundAlpha: 1` and `antialias: false` to cut compositor and edge-smoothing cost.
- **Culling (`cullable = true`):** Off by default. Enable with `cullArea` and `Culler` when **GPU-bound** with many off-screen objects. Avoid enabling blindly when **CPU-bound**, because bounds checks add CPU work.

### Sprites & Textures
- **Fastest render path:** `Sprite` rendering from **spritesheets** (texture atlases) minimizes individual textures.
- **Multi-texture batching:** PixiJS batches sprites across up to ~16 textures per draw call (hardware-dependent).
- **Mobile resolution scaling:** Use smaller textures on low-end devices; naming a 50% downscaled spritesheet with `@0.5x.png` lets PixiJS visually double it automatically.
- **GPU memory cleanup:** JavaScript GC does not immediately reclaim GPU memory.
  - Use `sprite.destroy({ children: true, texture: true, textureSource: true })` or `texture.source.unload()`.
  - PixiJS runs `GCSystem` automatically after `maxUnusedTime`.
  - When destroying large batches of textures at once, stagger destruction with randomized delays to prevent frame freezes.

### Graphics (Vector Shapes)
- **Keep geometry static:** Transforming (`x`, `y`, `rotation`, `scale`), changing `alpha`, or changing `tint` is cheap. Rebuilding paths every frame is expensive.
- **Small shapes batch well:** Graphics under ~100 points (rectangles, triangles, simple UI shapes) batch almost as fast as `Sprite` objects.
- **Avoid hundreds of complex vectors:** Rasterize or bake heavy static vector art into a `Texture` / `Sprite`.

### Text
- **Never mutate standard `Text` every frame:** Changing text string or style redraws to an internal 2D canvas and re-uploads a texture to the GPU.
- **Use `BitmapText` for live updates:** Ideal for score counters, timers, FPS readouts, and fast-changing HUD labels.
- **Tune resolution:** Standard `Text` matches renderer resolution by default; lowering `text.resolution` reduces texture memory where acceptable.

### Masks (Fastest to Slowest)

| Rank | Mask Type | Underlying Mechanism | Performance Guidance |
| :--- | :--- | :--- | :--- |
| **1 (Fastest)** | Axis-aligned Rectangle | GPU scissor rect | Preferred for rectangular clipping (scroll views, viewports). |
| **2 (Medium)** | `Graphics` mask | Stencil buffer | Good for custom shapes; avoid hundreds of active masks. |
| **3 (Slowest)** | `Sprite` mask | Post-processing filter | **Very expensive**; use sparingly. |

### Filters (Post-Processing)
- **Use sparingly:** Every filter adds offscreen render passes and shader work.
- **Release filter memory:** Clear with `container.filters = null` when no longer needed.
- **Set explicit bounds:** Define `container.filterArea = new Rectangle(x, y, w, h)` when dimensions are known so PixiJS skips dynamic bounds measurement.
- **Full-screen blurs:** Filter textures pool at screen size, but default blur padding can bump allocation up to the next power of two. Set `repeatEdgePixels: true` on full-screen `BlurFilter` instances.

### Blend Modes
- Switching blend modes breaks batching just like switching object types.
- Group matching blend modes consecutively: `Screen, Screen, Normal, Normal` (2 draw calls) beats `Screen, Normal, Screen, Normal` (4 draw calls).

### Containers & Interaction (Events)
- **Skip non-interactive subtrees:** Set `container.interactiveChildren = false` on decorative/background layers so pointer hit-testing skips traversal.
- **Simplify hit-testing:** Assign `hitArea = new Rectangle(x, y, w, h)` to avoid costly polygon or pixel hit checks.

### PixiJS v8 Performance Primitives
- **`cacheAsTexture(true)`:** Replaces v7 `cacheAsBitmap`. Snapshots a static, complex container into a single texture. Call `container.updateCacheTexture()` after changes and `cacheAsTexture(false)` to disable.
- **`RenderGroup`:** Marks a `Container` as a self-contained GPU rendering unit (e.g., game world vs HUD). If children do not change structurally, moving, scaling, rotating, or fading the group runs on the GPU with near-zero CPU cost.
- **`RenderLayer`:** Decouples global draw order from logical parent transforms (e.g., keeping nameplates or health bars above world obstacles while still following character position).
- **v8 `ParticleContainer`:** Redesigned around lightweight `Particle` objects instead of full `Sprite` instances. Explicitly mark properties (`position`, `rotation`, `color`, `vertex`) as `static` or `dynamic` to scale to hundreds of thousands of particles.

---

## 3. Priority #2 — Full PixiJS v8 Documentation Map

| Doc Section | Priority | Key Topics to Study | Practical Takeaway |
| :--- | :--- | :--- | :--- |
| **Getting Started** | `P0` | `intro`, Quick Start (`npm create pixi.js@latest`), `await app.init()` | Understand single `pixi.js` package and async initialization. |
| **Concepts: Architecture & Loop** | `P0` | WebGPU/WebGL2 `Renderer`, `Application`, `Ticker`, 3-stage render loop, Scene Graph | Know exact frame order: Ticker -> Scene Graph transforms -> Render pass. |
| **Concepts: Rendering & Memory** | `P0` | `performance-tips`, `RenderGroup`, `RenderLayer`, `Culling`, `GCSystem` | Control draw calls, GPU memory, and draw order cleanly. |
| **Concepts: Assets & Platform** | `P1` | `Assets` loader/bundles, `TextureSource -> Texture`, `Accessibility`, `Environments` (WebWorker/Adapter) | Load assets cleanly and know browser vs `OffscreenCanvas` worker rules. |
| **Components** | `P1` | `Container`, `Sprite` (`Animated`, `Tiling`, `NineSlice`), `Graphics`, `Text` (`HTMLText`, `BitmapText`), `Mesh`, `Filters`, `Masks`, `ParticleContainer` | Pick the lightest component for each job. |
| **Migrations (`v7 -> v8`)** | `P1` | Package consolidation, async init, `Graphics` chaining, `TextureSource`, `cacheAsTexture` | Avoid outdated v7 habits from older tutorials or AI snippets. |

### Key v7 -> v8 Habits to Unlearn
- **Package:** Use single `pixi.js` package (not `@pixi/core` / `@pixi/sprite`).
- **App Init:** Use `const app = new Application(); await app.init({...});` and `app.canvas` (not `app.view`).
- **Containers Only:** Only `Container` should hold children; treat `Sprite`, `Graphics`, `Text`, and `Mesh` as leaf nodes.
- **Graphics API:** Use shape-then-fill chaining (`graphics.rect(0, 0, 100, 100).fill({ color: 0xff0000 })`), not `beginFill()` / `endFill()`.
- **Textures & Caching:** `BaseTexture` is replaced by `TextureSource`; `cacheAsBitmap` is replaced by `cacheAsTexture`.

---

## 4. Recommended Study Sequence & Self-Check

Study in the order defined in [PLAN.md](../PLAN.md) (`Phase 1` -> `Phase 2` -> `Phase 3`), then test your understanding against these 5 questions:

1. **Batching:** Why does `Sprite / Graphics / Sprite / Graphics` cause 4 draw calls while grouping them causes 2, and what else breaks batching?
2. **Masks:** Rank Rectangle, `Graphics`, and `Sprite` masks from fastest to slowest and explain why each differs.
3. **Dynamic UI:** Why should live score counters use `BitmapText` instead of standard `Text`, and how should a HUD be separated from a camera-panning game world in v8?
4. **Caching vs Grouping:** When should you use `cacheAsTexture(true)` vs `RenderGroup` vs `RenderLayer`?
5. **Culling & GC:** Why is culling off by default in PixiJS v8, and how do `destroy()`, `texture.source.unload()`, and `GCSystem` differ?

---

## 5. Glossary

For the full concept map and architectural glossary, see [ARCHITECTURE.md](../ARCHITECTURE.md#glossary).

| Term | Plain-English Meaning |
| :--- | :--- |
| **Batching** | Combining multiple similar draw items into one GPU draw call to cut CPU/GPU driver overhead. |
| **Draw Call** | A single command sent from the CPU to the GPU telling it to draw a batch of geometry/textures. |
| **Spritesheet** | One combined image texture containing many smaller sprites plus frame coordinates (atlas). |
| **Scissor Rect** | Hardware-level rectangular clip region—the fastest way to mask an axis-aligned rectangle. |
| **Stencil Buffer** | An offscreen GPU mask buffer used for vector `Graphics` masks. |
| **`RenderGroup`** | A `Container` subtree whose render instructions are cached on the GPU for cheap whole-group transforms. |
| **`RenderLayer`** | A render-order layer that draws attached objects together regardless of where their transform parents live. |
| **`cacheAsTexture`** | Flattens an unchanging `Container` subtree into one reusable GPU texture. |
