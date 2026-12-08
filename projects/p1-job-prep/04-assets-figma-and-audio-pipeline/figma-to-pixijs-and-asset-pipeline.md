# Figma to PixiJS & Asset Pipeline

Turning designer **Figma** specs and raw art into fast, sharp, memory-lean **PixiJS v8** assets across desktop and mobile. Back to [`README.md`](../README.md).

## Table of Contents

- [1. Proactive Asset Audit Checklist](#1-proactive-asset-audit-checklist)
- [2. Texture Atlases, Mipmaps & Preloading](#2-texture-atlases-mipmaps--preloading)
- [3. Figma-to-Stage Dual-Orientation Layout](#3-figma-to-stage-dual-orientation-layout)
- [4. Crisp Typography & 9-Slice UI Panels](#4-crisp-typography--9-slice-ui-panels)
- [Glossary](#glossary)

---

## 1. Proactive Asset Audit Checklist

Remember Serhii's core expectation: *"be proactive with assets."* Never drop raw designer files straight into `public/`. Check these items first:

| Check | What Goes Wrong in Raw Exports | Clean Studio Fix |
| :--- | :--- | :--- |
| **Oversized Dimensions** | Designers export `1254×1254` or `2048×2048` symbols when cells render at `180×180` CSS px (wastes VRAM & bandwidth). | Downscale cleanly with **Lanczos** filtering to match max `3×` DPR display size (e.g., `512×512` or `768×768`). |
| **Inconsistent Naming** | Mix of `Symbol high_4.png`, `symbol_high3.png`, and spaces breaks automated loaders. | Normalize into strict predictable IDs (`high_amethyst.png`, `low_a.png`) via script before packing. |
| **Transparent Padding** | Huge empty transparent borders bloat atlas pages and misalign centers. | Trim transparent margins in TexturePacker / atlas packer while preserving anchor pivot metadata. |
| **Color Profile & Format** | Uncompressed PNGs take 5–10× more bytes than needed. | Convert packed atlases to **WebP** (with PNG fallback if needed) for ~75–90% smaller downloads. |

---

## 2. Texture Atlases, Mipmaps & Preloading

- **Pack into Spritesheets:** Combine all symbols, UI buttons, and win overlays into 1–2 atlases (`symbols.webp` + `symbols.json`) so PixiJS `Assets.load()` fetches them in minimal requests and batches them in minimal GPU draw calls.
- **Enable GPU Mipmaps (`autoGenerateMipmaps = true`):** When a `768×768` texture shrinks to `160px` on a mobile screen without mipmaps, edges shimmer and look noisy. Hardware mipmaps keep downscaled symbols silky smooth.
- **Two-Stage Loading Screen:**
  1. Load tiny splash logo + progress bar assets first (`< 150 KB`) so the player sees instant feedback on slow mobile 4G.
  2. Preload main game atlases, Spine data, audio sprites, and `await document.fonts.ready` with an accurate `0% → 100%` progress bar.
  3. Lazy-load heavy bonus-only assets in the background after entering `IDLE` if initial bundle size is tight.

---

## 3. Figma-to-Stage Dual-Orientation Layout

Desktop and mobile players hold their phones differently—uniform shrinking makes mobile buttons tiny and unreadable:
- **Dual Virtual Stage:** Define separate virtual coordinates (e.g. `1280×720` landscape vs. `820×1060` portrait when `height > width * 1.05`).
- **Thumb-Zone HUD:** On mobile portrait, move `SPIN`, `-`/`+` bet steppers, and `AUTO` into a clean lower thumb card (`56px+` touch targets) while keeping the `5×3` reels large in the upper half.
- **Dynamic DPR (`1×` to `3×`):** Read `Math.min(Math.max(window.devicePixelRatio || 1, 1), 3)` and update `app.renderer.resolution` on `window.resize`, `visualViewport.resize`, and `screen.orientation` changes so Retina phones and 4K monitors stay razor sharp even during browser zoom.

---

## 4. Crisp Typography & 9-Slice UI Panels

- **9-Slice (`NineSliceSprite`):** Export buttons, banners, and modal frames once as compact sliceable tiles instead of huge separate `800×500` background PNGs.
- **Fonts:** Always `await document.fonts.ready` before drawing Pixi `Text`, and bake numeric counters into **MSDF / Bitmap fonts** (`BitmapText`) for zero-cost frame updates.

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **Mipmaps** | Pre-computed smaller versions of a texture generated on the GPU so scaled-down sprites look smooth instead of pixelated. |
| **9-Slice** | Splitting a UI box into 9 regions so corners stay sharp while the middle stretches to any width or height. |
| **Lanczos Resampling** | High-quality image downscaling algorithm that preserves crisp edges better than basic bilinear scaling. |
