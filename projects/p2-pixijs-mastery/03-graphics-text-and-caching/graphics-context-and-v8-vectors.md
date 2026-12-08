# `GraphicsContext` & PixiJS v8 Vector Graphics

How **PixiJS v8** shares vector geometry across thousands of objects via `GraphicsContext` and avoids costly per-frame redraws. Back to [`README.md`](../README.md).

## Table of Contents

- [1. Fluent v8 `Graphics` Syntax](#1-fluent-v8-graphics-syntax)
- [2. Sharing Geometry with `GraphicsContext`](#2-sharing-geometry-with-graphicscontext)
- [3. Avoiding Per-Frame Redraw Traps](#3-avoiding-per-frame-redraw-traps)
- [Glossary](#glossary)

---

## 1. Fluent v8 `Graphics` Syntax

PixiJS v8 replaced `beginFill()` / `endFill()` / `lineStyle()` with clean chaining where **shape comes first, then `.fill()` or `.stroke()`**:

```ts
import { Graphics } from 'pixi.js';

const panel = new Graphics()
  .roundRect(0, 0, 260, 72, 12)
  .fill({ color: 0x0f172a, alpha: 0.9 })
  .stroke({ width: 2, color: 0x38bdf8, alpha: 0.8 });
```

Why this matters: PixiJS v8 parses paths cleanly into GPU-ready triangles once, instead of juggling stateful v7 fill cursors.

---

## 2. Sharing Geometry with `GraphicsContext`

If you need 500 identical coins, hex tiles, or payline markers:
- **Slow way:** Call `new Graphics().circle(0, 0, 10).fill(0xfacc15)` 500 times → triangulates and stores 500 separate geometry buffers!
- **Fast v8 way:** Build **one** `GraphicsContext` blueprint and share it across all 500 `Graphics` instances:

```ts
import { Graphics, GraphicsContext } from 'pixi.js';

// Built and triangulated ONCE
const coinContext = new GraphicsContext()
  .circle(0, 0, 12)
  .fill({ color: 0xfacc15 })
  .stroke({ width: 2, color: 0xfef08a });

// 500 lightweight instances sharing the exact same geometry
for (let i = 0; i < 500; i++) {
  const coin = new Graphics(coinContext);
  coin.position.set(i * 10, 100);
  stage.addChild(coin);
}

// On teardown: destroy shared context when no longer needed
coinContext.destroy();
```

---

## 3. Avoiding Per-Frame Redraw Traps

- **Never call `g.clear().rect(...).fill(...)` inside `app.ticker` unless shape geometry truly morphs every frame:** Rebuilding vector paths triangulates polygons on the CPU every 16 ms.
- **Transform instead of redrawing:** For progress bars, health bars, or pulsing win frames, draw the shape **once** and animate `scale.x`, `alpha`, or `tint` in `app.ticker`!
- **For complex static shapes (20+ paths):** Cache the container with `cacheAsTexture(true)` (see [`bitmap-text-and-cache-as-texture.md`](bitmap-text-and-cache-as-texture.md)) or export a sprite into your texture atlas.

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **`GraphicsContext`** | A reusable PixiJS v8 vector shape definition shared by multiple `Graphics` objects without duplicating geometry. |
| **Triangulation** | CPU step that converts vector shapes (circles, rounded rects, curves) into GPU triangles. |
| **`tint`** | Fast color multiplier applied per sprite/graphic on the GPU without rebuilding geometry or textures. |
