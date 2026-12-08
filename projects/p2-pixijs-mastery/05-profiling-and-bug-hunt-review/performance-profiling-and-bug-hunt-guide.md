# Performance Profiling & Bug-Hunt Self-Review

How to read **PixiJS v8** telemetry like a senior graphics engineer—plus **6 realistic PixiJS v8 bugs** to spot and fix on code reviews. Back to [`README.md`](../README.md).

## Table of Contents

- [1. Reading Performance Telemetry](#1-reading-performance-telemetry)
- [2. 6-Bug Code Review & Bug-Hunt Challenge](#2-6-bug-code-review--bug-hunt-challenge)
- [3. Answers & Production Fixes](#3-answers--production-fixes)
- [Glossary](#glossary)

---

## 1. Reading Performance Telemetry

| Metric | Healthy Target (60 FPS) | What a Spike Means |
| :--- | :--- | :--- |
| **Frame Time (ms)** | `<= 16.67 ms` (ideally `< 8 ms` on desktop so mobile stays `< 16 ms`) | Exceeding `16.67 ms` drops below `60 FPS`. Check CPU flamegraph vs. GPU fill-rate. |
| **Draw Calls** | As low as possible (`1–20` for a typical slot screen) | High draw calls (`100+`) usually point to un-packed textures, interleaved `blendMode`s, per-sprite `filters`, or per-item `mask`s. |
| **JS Heap (MB)** | Sawtooth stays flat; no continuous climb across rounds | A steadily climbing baseline across spins/scene switches signals leaked listeners, un-pooled objects, or un-destroyed scenes. |
| **GPU Texture Memory** | Minimal textures; sized to `<= 2048×2048` atlas pages | Oversized `1254×1254` un-packed PNGs or leaked `RenderTexture`s / `Text` canvases. |

---

## 2. 6-Bug Code Review & Bug-Hunt Challenge

Try spotting all **6 PixiJS v8 performance or memory bugs** in this realistic snippet before reading [Section 3](#3-answers--production-fixes):

```ts
// Find the 6 PixiJS v8 bugs!
const app = new Application({ resizeTo: window }); // Bug 1?
document.body.appendChild(app.view);

const scoreText = new Text({ text: '0' }); // Bug 2?
const panel = new Container();
panel.cacheAsBitmap = true; // Bug 3?

app.ticker.add((ticker) => {
  scoreText.text = String(Math.floor(performance.now())); // Bug 2 (continued)
  const offset = new Point(0, 2); // Bug 4?

  for (let i = 0; i < 200; i++) {
    const coin = new Graphics().circle(0, 0, 8).fill(0xfacc15); // Bug 5?
    coin.blendMode = i % 2 === 0 ? 'normal' : 'add'; // Bug 6?
    coin.position.set(i * 4, offset.y);
    stage.addChild(coin);
  }
});
```

*(Bonus check: nothing in that loop is pooled or ever `.destroy()`ed!)*

---

## 3. Answers & Production Fixes

| Bug | What Went Wrong | PixiJS v8 Fix |
| :---: | :--- | :--- |
| **1** | Synchronous `new Application({ ... })` + `app.view` is v7 syntax and breaks in v8. | `const app = new Application(); await app.init({ resizeTo: window });` and append `app.canvas`. |
| **2** | Mutating standard `Text` every tick re-renders an offscreen `<canvas>` and uploads a GPU texture 60 times/sec. | Use **`BitmapText`** with a pre-installed `BitmapFont` for per-frame numeric counters. |
| **3** | `cacheAsBitmap = true` is deprecated in v8. | Use **`panel.cacheAsTexture(true)`** (and only on truly static panels). |
| **4** | `new Point(0, 2)` inside `app.ticker` allocates garbage every frame, causing GC stutters. | Pre-allocate scratch variables or `Float32Array`s outside `app.ticker`. |
| **5** | Creating 200 `new Graphics().circle(...)` inside `app.ticker` rebuilds geometry and leaks thousands of objects per second! | Build **one shared `GraphicsContext`** once at init, pre-create or pool `Graphics(coinCtx)` instances, and update positions only. |
| **6** | Alternating `'normal'` and `'add'` `blendMode` across siblings flushes the GPU batch every single sprite (~200 draw calls instead of 2!). | Group `'normal'` instances in one container and `'add'` instances in a separate overlay container. |

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **Frame Budget (`16.67 ms`)** | Maximum milliseconds available to finish CPU + GPU work per frame at `60 FPS` (`1000 / 60`). |
| **Memory Leak** | Objects or GPU textures that stay allocated after they are no longer needed, causing memory to grow over time. |
