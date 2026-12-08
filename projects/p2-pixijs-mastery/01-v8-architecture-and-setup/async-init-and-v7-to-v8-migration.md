# Async Init & PixiJS v7 to v8 Migration

Why **PixiJS v8** initializes asynchronously and the exact API differences from PixiJS v7. Back to [`README.md`](../README.md).

## Table of Contents

- [1. Why `app.init()` Is Async in PixiJS v8](#1-why-appinit-is-async-in-pixijs-v8)
- [2. Standard v8 Bootstrap Pattern](#2-standard-v8-bootstrap-pattern)
- [3. PixiJS v7 vs. v8 Migration Cheat Sheet](#3-pixijs-v7-vs-v8-migration-cheat-sheet)
- [Glossary](#glossary)

---

## 1. Why `app.init()` Is Async in PixiJS v8

In PixiJS v7, calling `new Application({ width, height })` created a WebGL context synchronously inside the constructor. In **PixiJS v8**, one engine supports both **WebGPU** and **WebGL2**—and requesting a WebGPU GPU adapter from the browser (`navigator.gpu.requestAdapter()`) is asynchronous.

Therefore, v8 splits setup into two steps:
1. `const app = new Application();` creates an uninitialized application object (no canvas or renderer exists yet).
2. `await app.init({ ... });` detects or selects the GPU backend, initializes internal renderer systems, and creates `app.canvas`.

> **Common Mistake:** Reading `app.canvas`, `app.renderer`, or `app.screen` before `await app.init(...)` resolves will fail or return undefined values.

---

## 2. Standard v8 Bootstrap Pattern

```ts
import { Application } from 'pixi.js';

async function bootstrap(): Promise<void> {
  const app = new Application();

  await app.init({
    resizeTo: window,
    backgroundColor: 0x0f172a,
    antialias: true,
    autoDensity: true,
    resolution: Math.min(window.devicePixelRatio || 1, 2),
    preference: 'webgl', // or 'webgpu'
  });

  // In v8, use app.canvas (never app.view)
  document.getElementById('app')?.appendChild(app.canvas);
}
```

Key options to understand:
- **`preference: 'webgl' | 'webgpu'`:** Choose `'webgpu'` when targeting WebGPU with automatic WebGL fallback, or `'webgl'` when you need consistent WebGL2 behavior and extension support across older mobile browsers.
- **`autoDensity: true` + `resolution`:** Keeps CSS layout dimensions crisp on high-DPI (`2×` / `3×`) Retina displays without shrinking the visible stage.

---

## 3. PixiJS v7 vs. v8 Migration Cheat Sheet

| Feature | Deprecated v7 Pattern (Never Use) | Modern v8 Pattern (Always Use) |
| :--- | :--- | :--- |
| **Application Setup** | `new Application({ width: 800 })` | `const app = new Application(); await app.init({ ... });` |
| **Canvas Element** | `app.view` | `app.canvas` |
| **Graphics Drawing** | `g.beginFill(color); g.drawRect(...); g.endFill();` | `g.rect(...).fill(color)` or shared `GraphicsContext` |
| **Static Caching** | `container.cacheAsBitmap = true` | `container.cacheAsTexture(true)` |
| **Container Children** | `Sprite` having child sprites | Only `Container` (and subclasses like `Container`) should host children; keep `Sprite` as a leaf |
| **Asset Loading** | Legacy `Loader.shared` | `await Assets.load(...)` with bundles and spritesheet atlases |
| **Scene Cleanup** | `sprite.destroy()` without options | `container.destroy({ children: true, texture: true })` |

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **`app.canvas`** | The HTML `<canvas>` element created by PixiJS v8 after `await app.init()` completes. |
| **WebGPU** | Next-generation browser GPU API offering lower driver overhead than WebGL, initialized asynchronously. |
| **`autoDensity`** | Setting that scales CSS width/height back to logical pixels when `resolution > 1` so UI stays sharp instead of oversized. |
