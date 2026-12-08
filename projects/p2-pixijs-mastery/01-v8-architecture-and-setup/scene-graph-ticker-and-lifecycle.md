# Scene Graph, Ticker & Lifecycle

How PixiJS v8 organizes visual objects, drives animation loops via `app.ticker`, and tears down scenes safely. Back to [`README.md`](../README.md).

## Table of Contents

- [1. The Scene Graph (`app.stage` & `Container`)](#1-the-scene-graph-appstage--container)
- [2. `app.ticker`, Delta Time & Priorities](#2-appticker-delta-time--priorities)
- [3. Clean Scene Lifecycle Contract](#3-clean-scene-lifecycle-contract)
- [Glossary](#glossary)

---

## 1. The Scene Graph (`app.stage` & `Container`)

PixiJS renders a tree of display objects rooted at `app.stage`:
- **`Container` is the grouping node:** Use `Container` to group layers (`bgLayer`, `reelLayer`, `winLayer`, `hudLayer`) and apply transforms (`x`, `y`, `scale`, `rotation`, `alpha`, `visible`) to a whole group at once.
- **Leaf nodes in v8:** Treat `Sprite`, `Graphics`, `Text`, and `BitmapText` as **leaf nodes** (do not nest child sprites inside another `Sprite`). Put siblings inside a parent `Container` instead—this keeps v8's transform and batching pipelines fast and predictable.
- **Render order:** Siblings draw in array order (`children[0]` first, `children[last]` on top). Group objects by blend mode/layer using separate `Container`s rather than shuffling `zIndex` blindly.

---

## 2. `app.ticker`, Delta Time & Priorities

`app.ticker` runs once per `requestAnimationFrame` callback:

```ts
import { UPDATE_PRIORITY, type Ticker } from 'pixi.js';

app.ticker.add((ticker: Ticker) => {
  // Always scale movement by ticker.deltaMS (milliseconds since last frame)
  const dtSeconds = ticker.deltaMS / 1000;
  reel.y += speedPxPerSec * dtSeconds;
});
```

Key rules for production games:
- **Never hardcode per-frame pixels (`y += 10`):** A `120 Hz` phone would spin reels **2× faster** than a `60 Hz` laptop. Always multiply by `ticker.deltaMS` (or `ticker.deltaTime` normalized to 60 FPS).
- **Use `UPDATE_PRIORITY`:**
  - `NORMAL` (`0`): Game logic and animations.
  - `LOW` (`-25`): PixiJS's built-in `app.render()` pass.
  - `UTILITY` (`-50`): Post-render telemetry (reading frame draw calls right after `app.render()` finishes).
- **Pause on hidden tab:** Call `app.ticker.stop()` on `visibilitychange` when `document.hidden` is true, and `app.ticker.start()` on return so players do not hit huge `deltaMS` jumps or drain battery.

---

## 3. Clean Scene Lifecycle Contract

Every lab or game scene (Base Game, Free Spins Bonus, Pick-and-Win) should follow one explicit lifecycle:

| Method | Responsibility |
| :--- | :--- |
| **`init(app)`** | Load or bind textures, build `Container` tree, attach ticker/resize listeners. |
| **`update(deltaMS)`** | Pure frame update with zero object allocations (`new Point()`, arrays, closures). |
| **`resize(w, h)`** | Recompute virtual stage scale/position for landscape & portrait viewports. |
| **`destroy()`** | Remove ticker listeners, kill active tweens, and call `container.destroy({ children: true, texture: ... })`. |

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **Scene Graph** | The parent-child tree of `Container`s and display objects rooted at `app.stage`. |
| **`deltaMS`** | Elapsed milliseconds since the previous animation frame, used for frame-rate-independent motion. |
| **`UPDATE_PRIORITY`** | Numeric order controlling which `app.ticker` callbacks run before or after `app.render()`. |
