# Fixed Real Root Cause of Blurry Mobile Assets (`BlurFilter` 1× Pass + GPU Mipmaps)

Date: 2026-11-25

## Why Assets Still Looked Blurry on Mobile
1. **Permanent 1× Offscreen `BlurFilter` (`ReelColumn.ts`):** Every `ReelColumn` kept `this.filters = [this.blurFilter]` attached permanently—even when idle—and PixiJS v8 `BlurFilter` defaults to **`resolution: 1`** (ignoring the `3×` mobile DPR). As a result, all 5 reel columns were rasterized through a `1×` offscreen RenderTexture (~66px wide per symbol on portrait phones) and stretched 3× onto the screen!
2. **Missing Hardware Mipmaps (`assets.ts`):** Downscaling `768×768` sprites to mobile screen sizes (`~168px` physical) without `autoGenerateMipmaps = true` caused bilinear downsampling softness/aliasing.

## Fixes Applied
- **Detach `BlurFilter` When Idle & Inherit DPR ([`ReelColumn.ts`](../../../game/src/presentation/reels/ReelColumn.ts)):** Set `BlurFilter({ strengthX: 0, strengthY: 0, resolution: 'inherit' })`, initialize `this.filters = []`, attach `this.filters = [this.blurFilter]` **only** during active spins (`!reducedMotion`), and immediately detach (`this.filters = []`) on `land()` and `forceStop()`.
- **Enable GPU Mipmaps ([`assets.ts`](../../../game/src/presentation/assets.ts)):** Set `TextureSource.defaultOptions.autoGenerateMipmaps = true` before `Assets.load` and emblem creation.
- **Updated [`game/README.md`](../../../game/README.md)** and verified: **`9/9` files, `33/33` Vitest tests**, `tsc --noEmit`, `vite build`, and `0` Pixi/DOM imports in `src/core/`.
