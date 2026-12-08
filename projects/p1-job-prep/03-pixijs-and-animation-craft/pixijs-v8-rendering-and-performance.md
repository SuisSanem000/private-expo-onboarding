# PixiJS v8 Rendering & Performance

Core **PixiJS v8** architecture and performance habits specifically requested by **Serhii** in [`cto-said-before-onboarding.md`](../../../resources/project2-cto-said-learn-stuff/cto-said-before-onboarding.md). Practice every concept hands-on in [`phase-1-guide.md`](../../p2-pixijs-mastery/phase-1-guide.md). Back to [`README.md`](../README.md).

## Table of Contents

- [1. PixiJS v8 Initialization & Core APIs](#1-pixijs-v8-initialization--core-apis)
- [2. Draw-Call Batching & What Breaks It](#2-draw-call-batching--what-breaks-it)
- [3. Textures, GraphicsContext & Text Efficiency](#3-textures-graphicscontext--text-efficiency)
- [4. Caching, Culling & Zero-GC Ticker Loops](#4-caching-culling--zero-gc-ticker-loops)
- [5. Memory & GPU Lifecycle Cleanup](#5-memory--gpu-lifecycle-cleanup)
- [Glossary](#glossary)

---

## 1. PixiJS v8 Initialization & Core APIs

- **Async `app.init()`:** Create `const app = new Application();` then `await app.init({ ... });` before touching `app.canvas` or `app.renderer`. (Supports both WebGPU and WebGL2).
- **`app.canvas`:** Replaces deprecated v7 `app.view`.
- **Fluid `Graphics` API:** Use v8 chaining (`g.roundRect(0, 0, 100, 40, 8).fill(0x0f172a).stroke({ width: 2, color: 0x38bdf8 })`) instead of v7 `beginFill()` / `endFill()`.

---

## 2. Draw-Call Batching & What Breaks It

Every GPU draw call carries CPU overhead. PixiJS v8 batches up to **16 textures** in a single draw call—**if** consecutive siblings share the same GPU state.

| What Breaks Batching | Why It Costs Extra Draw Calls | Production Fix in Slot Games |
| :--- | :--- | :--- |
| **Interleaved `blendMode`** | Switching `normal` ↔ `add` flushes the current batch. | Group additive glow/sparkle sprites into their own container layer above normal symbols. |
| **Per-sprite `filters`** | Each filter allocates an offscreen `RenderTarget` pass. | Apply filters to a parent container—or detach filters (`filters = []`) when idle (as learned in `Royal Jewel Vault` mobile QA!). |
| **Many separate PNGs** | Exceeding 16 active textures forces batch flushes. | Pack symbols and UI chrome into **1–2 WebP/PNG spritesheet atlases**. |
| **Nested `mask`s** | Stencil/scissor masks flush batches before and after. | Mask once at the entire `ReelGrid` container, never per individual reel cell. |

---

## 3. Textures, GraphicsContext & Text Efficiency

- **Texture Atlases (`Assets.load`):** Load packed JSON + WebP/PNG spritesheets so dozens of symbols share one base texture.
- **Shared `GraphicsContext`:** When drawing repeated vector badges, win frames, or grid lines, build one `new GraphicsContext()` and pass it into `new Graphics(sharedContext)` rather than rebuilding vector geometry per instance.
- **`BitmapText` for Fast-Changing Numbers:** Standard `Text` redraws an offscreen 2D `<canvas>` and re-uploads a GPU texture every time `.text` changes. Use **`BitmapText`** (pre-baked glyph atlas) for win roll-up counters, multipliers, countdowns, and HUD telemetry. Use `HTMLText` or static `Text` only for labels that rarely change.

---

## 4. Caching, Culling & Zero-GC Ticker Loops

- **`cacheAsTexture(true)`:** Replaces deprecated `cacheAsBitmap`. Use on complex, multi-layered static UI frames, paytable backgrounds, or cabinet bezels that do not animate every frame. Toggle off if its children animate continuously.
- **`cullable = true`:** Enable on off-screen symbols, large map/reel strips, or scrollable paytable lists so PixiJS skips GPU submission outside the viewport.
- **Zero-GC `app.ticker` Loops:** Never allocate `new Point()`, temporary arrays, strings, or closures inside `app.ticker` callbacks. Pre-allocate typed arrays (`Float32Array`) or reuse scratch variables.
- **Object Pooling:** Recycle win coins, sparks, and explosion particles through an `ObjectPool<T>` instead of `new Sprite()` / `.destroy()` mid-spin.

---

## 5. Memory & GPU Lifecycle Cleanup

Slot casinos often keep one browser tab open for hours across multiple games:
- **Explicit scene teardown:** Call `sceneContainer.destroy({ children: true, texture: true })` (or `texture: false` if textures belong to a shared atlas still in use) when unloading a bonus scene or switching games.
- **Remove listeners:** Always remove `app.ticker` callbacks, `window.resize` listeners, and shared `GraphicsContext` instances (`context.destroy()`) on teardown.

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **RenderTarget** | An offscreen GPU texture buffer used by filters (`BlurFilter`, `GlowFilter`) before compositing back to the screen. |
| **Batch Flush** | Ending the current GPU draw batch early because the next object changed texture page, blend mode, mask, or filter. |
| **`BitmapText`** | Fast text renderer using a pre-generated font texture atlas so changing numbers costs zero canvas uploads. |
