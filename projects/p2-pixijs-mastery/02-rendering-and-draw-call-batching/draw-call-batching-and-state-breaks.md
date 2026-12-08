# Draw-Call Batching & State Breaks

How **PixiJS v8** batches sprites into single GPU draw calls—and the hidden traps that silently tank mobile FPS. Back to [`README.md`](../README.md).

## Table of Contents

- [1. How Batching Works (Up to 16 Textures)](#1-how-batching-works-up-to-16-textures)
- [2. What Breaks a Batch](#2-what-breaks-a-batch)
- [3. Fixing Batch Breaks in Slot Games](#3-fixing-batch-breaks-in-slot-games)
- [Glossary](#glossary)

---

## 1. How Batching Works (Up to 16 Textures)

Sending data from JavaScript (CPU) to the graphics card (GPU) has fixed setup cost per **draw call**. Instead of issuing 4,000 separate draw calls for 4,000 sprites, PixiJS v8 combines consecutive sprites into **one vertex buffer** and binds up to **16 texture units** simultaneously inside a single multi-texture shader batch.

- **Best case:** 4,000 sprites using 1–16 textures with the same `blendMode` and no per-sprite filters render in **1 to a few draw calls** at locked 60 FPS.
- **Worst case:** Bad ordering or per-sprite state changes force **hundreds or thousands of draw calls** for the exact same 4,000 sprites, causing CPU bottlenecks and dropped frames on mobile.

---

## 2. What Breaks a Batch

Every time PixiJS walks the scene graph and encounters a GPU state change, it must **flush** the current batch and start a new draw call:

| Batch Breaker | Why It Flushes the Batch | Example Mistake |
| :--- | :--- | :--- |
| **1. Interleaved `blendMode`** | GPU cannot mix `normal` and `add` blending inside one draw call. | Adding an `add`-blended glow child inside every individual symbol `Container`. |
| **2. Per-Sprite `filters`** | Each `Filter` forces offscreen `RenderTarget` switches and separate shader passes. | Putting `new BlurFilter()` or `GlowFilter` on 15 individual reel symbols. |
| **3. Per-Item `mask`** | Enabling/disabling stencil or scissor masks breaks the active batch twice (enter + exit). | Clipping each symbol or card individually instead of masking one parent `Container`. |
| **4. >16 Distinct Textures** | Standard multi-texture batching supports up to 16 texture slots per draw call. | Loading 50 standalone `symbol_01.png` files instead of packing them into 1–2 atlases. |
| **5. Interleaved `Text` vs `Sprite`** | Separate un-batched `Text` canvases or mixed `HTMLText` break sprite runs. | Placing dynamic standard `Text` labels directly between sprite rows. |

---

## 3. Fixing Batch Breaks in Slot Games

Structure your display tree by **render state** rather than only by game object:

```text
reelGridContainer (1 shared mask for all 5 reels)
├── symbolLayer          (all base symbols from 1 WebP atlas, blendMode = 'normal')
├── winOverlayLayer      (all pulsing frames from same atlas, blendMode = 'normal')
└── additiveGlowLayer    (all 'add'-blended sparkles grouped together in 1 batch!)
```

- **Group by `blendMode`:** Put all `'add'` glows in a single overlay container above `'normal'` symbols so `'normal'` stays 1 batch and `'add'` stays 1 batch (2 draw calls total instead of 30!).
- **Detach idle filters:** Only attach `BlurFilter` while a reel is actively scrolling—or use pre-baked blurred textures in the atlas for zero filter passes.
- **Pack into atlases:** 15 symbols in 1 spritesheet count as **1 texture slot**, leaving 15 slots free for UI, backgrounds, and `BitmapText`.

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **Batch Flush** | Finishing and submitting the current GPU draw call early because the next object needs a different GPU state. |
| **Blend Mode** | How pixel colors combine with pixels underneath (e.g., `'normal'` vs. `'add'` for glowing effects). |
| **Stencil / Scissor Mask** | GPU clipping region that hides pixels outside a shape (`mask`), requiring state switches before and after. |
