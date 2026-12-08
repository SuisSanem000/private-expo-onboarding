# High-Res `768×768` Lanczos Textures, `512×512` Emblems & `3×` DPR Support

Date: 2026-11-25

## Why Mobile & 2K/4K Screens Looked Soft
1. `clampDevicePixelRatio` capped `devicePixelRatio` at `2`, causing `3×` mobile Retina displays (modern iPhones / flagship Android) to upscale from `2×`.
2. Symbol frames were `512×512` (downscaled via `sips`) and packed at WebP `quality=90`, while `WILD`/`SCATTER` canvas emblems were only `256×256`.

## Fixes Implemented
- **Raised DPR Cap to `3×` ([`layout.ts`](../../../game/src/presentation/layout.ts), [`layout.test.ts`](../../../game/tests/presentation/layout.test.ts)):** `clampDevicePixelRatio` now allows `[1, 3]` for native sharpness on `3×` phones and 2K/4K monitors.
- **`768×768` Lanczos Atlas ([`normalize-assets.mjs`](../../../game/scripts/normalize-assets.mjs)):** Resizes directly from raw `1254×1254` PNGs using Pillow `Image.Resampling.LANCZOS` at `768×768` and packs `symbols.webp` at `quality=96, method=6` (`1081.1 KB`, ~89% smaller than raw `9.7 MB` PNGs).
- **`512×512` Vector Emblems ([`assets.ts`](../../../game/src/presentation/assets.ts)):** Doubled `WILD` and `SCATTER` procedural canvas resolution from `256×256` to `512×512` (`scale = 2`).
- **Updated Docs & Verified:** Updated [`game/README.md`](../../../game/README.md); `31/31` Vitest tests, `tsc --noEmit`, and `vite build` all passed.
