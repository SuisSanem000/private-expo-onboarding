# Texture Atlases & Asset Management

How **PixiJS v8 `Assets`** and **spritesheet atlases** cut HTTP requests, save GPU memory, and keep draw calls minimal. Back to [`README.md`](../README.md).

## Table of Contents

- [1. Why Standalone Image Files Hurt Performance](#1-why-standalone-image-files-hurt-performance)
- [2. Loading Spritesheet Atlases with `Assets`](#2-loading-spritesheet-atlases-with-assets)
- [3. VRAM Budgeting, WebP & GPU Mipmaps](#3-vram-budgeting-webp--gpu-mipmaps)
- [Glossary](#glossary)

---

## 1. Why Standalone Image Files Hurt Performance

Loading 40 separate PNGs (`ruby.png`, `btn_spin.png`, `frame.png`, ...) causes three problems:
1. **Network stalls:** Dozens of HTTP requests delay game boot on mobile networks.
2. **Batch breaks:** Once you exceed 16 active textures in view, PixiJS must flush batches constantly.
3. **Wasted GPU padding:** Drivers align individual textures in VRAM; packing them together packs pixels tightly.

A **Texture Atlas (Spritesheet)** combines all related sprites into **one image** (`symbols.webp`) plus **one JSON map** (`symbols.json`) telling PixiJS the `(x, y, width, height)` rectangle of each frame.

---

## 2. Loading Spritesheet Atlases with `Assets`

PixiJS v8 uses `Assets` (replacing legacy `Loader`):

```ts
import { Assets, Sprite } from 'pixi.js';

// Load a packed spritesheet once (Pixi parses JSON + image together)
const sheet = await Assets.load('/assets/symbols/symbols.json');

// Create sprites from sub-textures sharing ONE base GPU texture
const ruby = new Sprite(sheet.textures['high_ruby.png']);
```

Best practices for production games:
- **Use Asset Bundles (`Assets.init({ manifest })`):** Separate `boot` (tiny splash + progress bar), `base-game` (reels + HUD), and `bonus` (heavy bonus round art) so the game becomes interactive fast.
- **Unload unused bundles:** When leaving a heavy bonus or switching scenes, call `await Assets.unloadBundle('bonus')` if VRAM is tight on low-end mobile devices.

---

## 3. VRAM Budgeting, WebP & GPU Mipmaps

File download size (MB on disk) is **not** GPU memory size (VRAM)!
- A `2048×2048` RGBA texture takes **`2048 × 2048 × 4 bytes = 16 MB` of raw VRAM**, even if the compressed WebP on disk is only `250 KB`!
- **Size textures to real display need:** Never ship `1254×1254` symbol images for `180px` reel cells. Downscale cleanly (e.g., `512×512` or `768×768` for `3×` Retina) before packing the atlas.
- **Keep atlas dimensions `<= 2048×2048` for mobile compatibility:** Almost every mobile GPU supports `2048×2048` safely (some older devices struggle or waste memory on `4096×4096` pages).
- **Enable mipmaps (`autoGenerateMipmaps = true`):** Mipmaps pre-filter smaller copies of a texture on the GPU so high-res symbols look crisp and flicker-free when scaled down on small phone screens.

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **Texture Atlas (Spritesheet)** | One combined image plus a JSON coordinate map holding many sprites so they render in one texture slot. |
| **VRAM** | Video RAM on the GPU where uncompressed RGBA textures live (`width × height × 4` bytes per texture). |
| **Asset Bundle** | Named group of assets in PixiJS `Assets` loaded or unloaded together per game stage. |
