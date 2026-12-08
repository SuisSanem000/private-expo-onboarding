# Culling & GPU Memory Cleanup

Skipping off-screen work with **`cullable = true`** and preventing WebGL/WebGPU memory leaks with explicit **`.destroy()`** patterns. Back to [`README.md`](../README.md).

## Table of Contents

- [1. Off-Screen Culling (`cullable = true`)](#1-off-screen-culling-cullable--true)
- [2. GPU Memory Cleanup (`.destroy()`)](#2-gpu-memory-cleanup-destroy)
- [3. Scene Switch Teardown Checklist](#3-scene-switch-teardown-checklist)
- [Glossary](#glossary)

---

## 1. Off-Screen Culling (`cullable = true`)

By default, PixiJS submits every `visible` child in the scene graph to the renderer—even items scrolled off-screen!
- **How `cullable` works:** Setting `displayObject.cullable = true` tells PixiJS's `Culler` pass to check the object's bounds against `cullArea` (or the screen viewport) before rendering and skip GPU submission when completely off-screen.
- **When to use it:**
  - Large scrolling game maps, long paytable lists, or oversized symbol grids where many sprites sit outside the camera.
  - Note: Bounding-box checks have a small CPU cost per object, so enable `cullable = true` on **large off-screen containers or heavy worlds**, and profile if you have 10,000 tiny on-screen sprites (where culling everything on-screen adds CPU checks without skipping anything).
- **Set `cullArea` when known:** Assigning a fixed `container.cullArea = new Rectangle(...)` skips expensive recursive child-bounds measurement!

---

## 2. GPU Memory Cleanup (`.destroy()`)

Removing a `Container` with `app.stage.removeChild(scene)` does **not** free its textures, geometry buffers, or child listeners! In casino lobbies where players keep tabs open for hours across bonus rounds, leaked textures eventually trigger `webglcontextlost` or crash mobile Safari.

Use explicit `.destroy(...)` options in PixiJS v8:

| Scenario | Recommended `.destroy(...)` Call | Why |
| :--- | :--- | :--- |
| **Scene owns temporary/procedural textures** | `scene.destroy({ children: true, texture: true })` | Frees child display objects **and** temporary GPU textures created by that scene. |
| **Scene uses shared atlas textures** | `scene.destroy({ children: true, texture: false })` | Destroys sprites/containers while keeping the shared atlas alive for other scenes! |
| **Shared `GraphicsContext`** | `sharedContext.destroy()` | Frees GPU vertex/index buffers once no `Graphics` instance uses that context. |
| **Whole `Application` (HMR / game exit)** | `app.destroy(true, { children: true, texture: true })` | Tears down renderer, canvas, ticker, and stage cleanly. |

---

## 3. Scene Switch Teardown Checklist

1. Remove `app.ticker` callbacks bound to the old scene (`app.ticker.remove(fn, ctx)`).
2. Kill active GSAP tweens (`gsap.killTweensOf(...)`) and clear pending timers.
3. Remove window/DOM event listeners (`resize`, `keydown`, `visibilitychange`).
4. Detach from `app.stage` and call `.destroy({ children: true, ... })`.
5. Unload heavy scene-only `Assets` bundles if no longer needed.

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **`cullable = true`** | PixiJS flag that skips rendering objects located completely outside the visible viewport. |
| **`cullArea`** | Explicit bounding rectangle used for culling so PixiJS does not recalculate child bounds every frame. |
| **Orphaned Texture** | A GPU texture left allocated in VRAM after its `Sprite` was removed without `.destroy()`. |
