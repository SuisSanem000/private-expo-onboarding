# PixiJS v8 Onboarding Guide (CTO Summary)

Distilled from CTO Serhii's message in [cto-said-before-onboarding.md](../resources/cto-said-before-onboarding.md) and cross-checked against the official PixiJS 8.x documentation. Unfamiliar rendering terms are defined in [ARCHITECTURE.md](./ARCHITECTURE.md#glossary).

---

## Source Links From CTO

1. **Top Priority — Performance Tips:** `https://pixijs.com/8.x/guides/concepts/performance-tips`
2. **General Reference — Full v8 Documentation:** `https://pixijs.com/8.x/guides/getting-started/intro` *(note: line 8 of the source file glued `intro` onto the pasted link preview text; the canonical URL is `https://pixijs.com/8.x/guides/getting-started/intro`)*.

---

## Part 1 — CTO Priority: PixiJS v8 Performance Tips (All 10 Areas)

| Area | Key Rules & Exact v8 APIs | Why It Matters |
| :--- | :--- | :--- |
| **1. General** | - **Profile first** (browser Performance / GPU tools) before optimizing.<br>- Keep scene object count reasonable.<br>- **Group by object type** in the scene graph (`sprite/sprite/graphic/graphic` = 2 draw calls; `sprite/graphic/sprite/graphic` = 4).<br>- On older mobile devices, pass `backgroundAlpha: 1` and `antialias: false` to `Renderer` / `Application`.<br>- Culling is **off by default** (`cullable = true` or `Culler`). | Prevents premature optimization, avoids unnecessary batch breaks, cuts mobile fill-rate/MSAA cost, and avoids CPU bounds-check overhead unless GPU-bound. |
| **2. Sprites** | - Pack images into **Spritesheets** to minimize total textures.<br>- Sprites batch up to **16 textures** per draw call (hardware-dependent) and are the fastest render path.<br>- For older/low-res devices, name 50%-downscaled spritesheets `@0.5x.png` so PixiJS doubles them visually.<br>- Keep draw order consistent with batching. | Minimizes texture swaps and keeps rendering inside the fast sprite batcher. |
| **3. Graphics** | - Avoid rebuilding vector shapes every frame (`transform`, `alpha`, and `tint` changes are cheap).<br>- Small `Graphics` objects (`<= 100` points, e.g., rectangles, triangles) **auto-batch** and match sprite speed.<br>- Avoid hundreds of complex `Graphics`; bake them into textures/sprites instead. | Re-triangulating complex vectors every frame stalls the CPU; baking turns complex shapes into fast batched sprites. |
| **4. Texture** | - PixiJS includes an automatic Texture Garbage Collector.<br>- Unload manually when needed via `texture.source.unload()` or `Assets.unload()`.<br>- **Stagger bulk destruction** across frames (e.g., destroy 5 textures per frame).<br>- **WebGPU:** Create single-pass antialiased render textures (no filters/masks reopening them, no `clear: false`) with `transient: true`. | Destroying dozens of textures in one frame causes stutter; `transient: true` discards multisample depth/stencil/color buffers instead of writing them to memory. |
| **5. Text** | - Avoid changing standard `Text` content or styles every frame.<br>- Use `BitmapText` for frequently changing text.<br>- Lower `text.resolution` when full renderer resolution is unnecessary. | Standard `Text` redraws to an internal 2D canvas and re-uploads a GPU texture on every change; `BitmapText` draws from a pre-built glyph atlas. |
| **6. Masks** | - Avoid using hundreds of masks in one scene.<br>- Speed order (fastest -> slowest):<br>  1. **Axis-aligned Rectangle mask** (scissor rect)<br>  2. **Graphics mask** (stencil buffer)<br>  3. **Sprite mask** (uses filters — very expensive). | Choosing scissor rects over stencil or sprite filters eliminates costly offscreen passes. |
| **7. Filters** | - Use sparingly; stacking or spamming filters hurts FPS.<br>- Release memory with `container.filters = null`.<br>- Set explicit `container.filterArea = new Rectangle(x, y, w, h)` when bounds are known.<br>- On full-screen `BlurFilter`, set `repeatEdgePixels: true`. | `filterArea` skips expensive child bounding-box measurement; `repeatEdgePixels: true` stops blur padding from pushing screen-sized pooled textures into the next power-of-two size. |
| **8. BlendModes** | - Group objects sharing the same blend mode (`Screen/Screen/Normal/Normal` = 2 draw calls vs. `Screen/Normal/Screen/Normal` = 4). | Every blend mode switch breaks the active GPU batch. |
| **9. Events** | - Set `interactiveChildren = false` on containers with no interactive descendants.<br>- Set `hitArea = new Rectangle(x, y, w, h)` on containers with known click bounds. | Prevents the pointer event system from recursively crawling and hit-testing hundreds of non-interactive children. |
| **10. Custom Rendering** | - Update only changed slices of large buffers via `buffer.update(sizeInBytes, offsetInBytes)`.<br>- **WebGPU:** Record repeated custom draws with `renderer.encoder.beginBundle()` / `endBundle()`, replay via `executeBundle()`, and check `isBundleValid()` on target changes or device loss. | Avoids re-uploading entire GPU buffers and reduces per-frame WebGPU command encoding overhead. |

---

## Part 2 — Full PixiJS v8 Documentation Map

Base URL: `https://pixijs.com/8.x/guides`

### Priority Legend
- **P0 — CTO Priority:** Master thoroughly first.
- **P1 — Must-Know Core:** Essential architecture, scene tree, lifecycle, and v8 differences.
- **P2 — Practical Components:** Everyday objects, input, effects, and TypeScript usage.
- **P3 — Reference / As-Needed:** Specialized helpers and legacy migration notes.

### 1. Getting Started

| Page | Priority | Focus | Official Link |
| :--- | :--- | :--- | :--- |
| Introduction | P1 | Engine capabilities (WebGPU/WebGL, use cases) | [intro](https://pixijs.com/8.x/guides/getting-started/intro) |
| Quick Start | P1 | CLI scaffolding (`npm create pixi.js@latest`) & minimal app | [quick-start](https://pixijs.com/8.x/guides/getting-started/quick-start) |
| Ecosystem | P2 | DevTools, React integration, AssetPack, Filters, UI, Spine | [ecosystem](https://pixijs.com/8.x/guides/getting-started/ecosystem) |

### 2. Core Concepts

| Page | Priority | Focus | Official Link |
| :--- | :--- | :--- | :--- |
| Performance Tips | **P0** | CTO's #1 link — all 10 optimization areas | [performance-tips](https://pixijs.com/8.x/guides/concepts/performance-tips) |
| Architecture | P1 | Renderer, Container, Assets, Ticker, Extensions map | [architecture](https://pixijs.com/8.x/guides/concepts/architecture) |
| Scene Graph | P1 | Parent-child transforms, local vs. global coordinates, draw order | [scene-graph](https://pixijs.com/8.x/guides/concepts/scene-graph) |
| Render Loop | P1 | Frame lifecycle from ticker update to GPU draw | [render-loop](https://pixijs.com/8.x/guides/concepts/render-loop) |
| Render Groups | **P0/P1** | GPU-accelerated subtree transforms (`isRenderGroup`) | [render-groups](https://pixijs.com/8.x/guides/concepts/render-groups) |
| Render Layers | P1 | Separating draw order from logical scene hierarchy | [render-layers](https://pixijs.com/8.x/guides/concepts/render-layers) |
| Garbage Collection | **P0/P1** | `GCSystem`, `unload()`, and `.destroy()` GPU memory safety | [garbage-collection](https://pixijs.com/8.x/guides/concepts/garbage-collection) |
| TypeScript | P2 | Strict v8 types and typed events/extensions | [typescript](https://pixijs.com/8.x/guides/concepts/typescript) |
| Environments | P3 | Browser vs. Node, Web Workers, Tauri, Electron | [environments](https://pixijs.com/8.x/guides/concepts/environments) |

### 3. Components — Scene Objects (`components/scene-objects/`)

| Page | Priority | Focus | Official Link |
| :--- | :--- | :--- | :--- |
| Scene Objects Overview | P1 | Shared container/renderable behavior | [scene-objects](https://pixijs.com/8.x/guides/components/scene-objects) |
| Container | P1 | Grouping, hierarchy, and `cacheAsTexture()` | [container](https://pixijs.com/8.x/guides/components/scene-objects/container) |
| Sprite | P1 | Textures, anchors, tinting, spritesheet frames | [sprite](https://pixijs.com/8.x/guides/components/scene-objects/sprite) |
| Graphics | P1 | Shape-then-fill API, `GraphicsContext` reuse, auto-batching | [graphics](https://pixijs.com/8.x/guides/components/scene-objects/graphics) |
| Text | P1 | `Text`, `BitmapText`, `HTMLText`, resolution trade-offs | [text](https://pixijs.com/8.x/guides/components/scene-objects/text) |
| ParticleContainer | P2 | High-count sprites & `dynamicProperties` static/dynamic split | [particle-container](https://pixijs.com/8.x/guides/components/scene-objects/particle-container) |
| NineSliceSprite | P2 | Scalable UI panels without corner distortion | [nine-slice-sprite](https://pixijs.com/8.x/guides/components/scene-objects/nine-slice-sprite) |
| TilingSprite | P2 | Repeating/scrolling backgrounds from one texture | [tiling-sprite](https://pixijs.com/8.x/guides/components/scene-objects/tiling-sprite) |
| Mesh | P2 | Custom geometry, UVs, and shaders | [mesh](https://pixijs.com/8.x/guides/components/scene-objects/mesh) |

### 4. Components — Systems & Utilities (`components/`)

| Page | Priority | Focus | Official Link |
| :--- | :--- | :--- | :--- |
| Application | P1 | Async `app.init()`, plugins (`ResizePlugin`, `TickerPlugin`) | [application](https://pixijs.com/8.x/guides/components/application) |
| Assets | P1 | `Assets.load()`, bundles, manifests, `Assets.unload()` | [assets](https://pixijs.com/8.x/guides/components/assets) |
| Events | P1 | `eventMode`, `interactiveChildren`, `hitArea`, pointer events | [events](https://pixijs.com/8.x/guides/components/events) |
| Ticker | P1 | Delta time, priorities, shared vs. custom tickers | [ticker](https://pixijs.com/8.x/guides/components/ticker) |
| Filters | P2 | Built-in filters, custom filters, `filterArea`, memory cleanup | [filters](https://pixijs.com/8.x/guides/components/filters) |
| Renderers | P2 | WebGL, WebGPU, Canvas internals & initialization flags | [renderers](https://pixijs.com/8.x/guides/components/renderers) |
| Math & Color | P2 | `Point`, `Rectangle`, `Matrix`, `Color` utilities | [math](https://pixijs.com/8.x/guides/components/math) / [color](https://pixijs.com/8.x/guides/components/color) |
| Accessibility | P3 | Screen-reader and keyboard overlays | [accessibility](https://pixijs.com/8.x/guides/components/accessibility) |
| Extensions / Environment / GIF / Utils | P3 | Custom plugins, platform adapters, animated GIFs, helpers | [extensions](https://pixijs.com/8.x/guides/components/extensions) / [environment](https://pixijs.com/8.x/guides/components/environment) / [gif](https://pixijs.com/8.x/guides/components/gif) / [utils](https://pixijs.com/8.x/guides/components/utils) |

### 5. Third-Party & Migrations

| Page | Priority | Focus | Official Link |
| :--- | :--- | :--- | :--- |
| v8 Migration Guide | **P1** | Prevents copying outdated v7 patterns into new code | [migrations/v8](https://pixijs.com/8.x/guides/migrations/v8) |
| Mixing Three.js & PixiJS | P3 | Combining 2D Pixi overlays with 3D Three.js canvases | [mixing-three-and-pixi](https://pixijs.com/8.x/guides/third-party/mixing-three-and-pixi) |
| Older Migrations (v5–v7) | P3 | Only needed if reading legacy codebases | [v7](https://pixijs.com/8.x/guides/migrations/v7) / [v6](https://pixijs.com/8.x/guides/migrations/v6) / [v5](https://pixijs.com/8.x/guides/migrations/v5) |

---

## Key PixiJS v8 Gotchas (Avoid v7 Habits)

- **Single package:** Import from `'pixi.js'`, not legacy `@pixi/*` sub-packages.
- **Async init:** `const app = new Application(); await app.init({ ... });` (not synchronous constructor options).
- **Graphics API:** Draw path first, then call `.fill(...)` / `.stroke(...)`, and share reusable geometry with `GraphicsContext`.
- **Textures & caching:** `TextureSource` replaces `BaseTexture`; `container.cacheAsTexture()` replaces `cacheAsBitmap`.
- **Built-in v8 features:** `RenderGroup`, `RenderLayer`, and `Culler` are core v8 primitives—no external plugins needed.
- **Containers only for children:** Only `Container` should hold children; treat `Sprite`, `Graphics`, `Text`, and `Mesh` as leaf nodes.

---

## Self-Check Questions (Before Moving to Code)

1. **Batching:** Why does `Sprite / Graphics / Sprite / Graphics` cause 4 draw calls while grouping them causes 2, and what else breaks batching?
2. **Masks:** Rank Rectangle, `Graphics`, and `Sprite` masks from fastest to slowest and explain why each differs.
3. **Dynamic UI:** Why should live score counters use `BitmapText` instead of standard `Text`, and how does `RenderGroup` help separate a HUD from a moving world?
4. **Grouping vs. Layering vs. Caching:** When should you use `RenderGroup`, `RenderLayer`, or `cacheAsTexture(true)`?
5. **Culling & GC:** Why is culling off by default in PixiJS v8, and why should bulk texture destruction be staggered across frames?
