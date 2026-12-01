# Plan

> Phased onboarding learning and preparation plan. Review and approve before moving into hands-on implementation.

---

## Approval Status
- **Status:** Draft — ready for review (learning and planning phase, no code yet).

---

## Goal
Prepare for the new engineering role by mastering PixiJS v8 fundamentals and rendering performance optimization as prioritized in [cto-said-before-onboarding.md](../resources/cto-said-before-onboarding.md), while keeping project state, study notes, and dated logs organized as new `resources/` arrive.

## Scope & Non-Goals
- **In Scope:**
  - Workspace initialization ([Root README.md](../README.md), [STATE.md](./STATE.md), [ARCHITECTURE.md](./ARCHITECTURE.md), `.gitignore`).
  - Dedicated study guide and performance breakdown in [pixijs-v8-cto-study-guide.md](./study/pixijs-v8-cto-study-guide.md).
  - Phased learning roadmap and task tracking.
  - Link-only response logging workflow in [logs/README.md](./logs/README.md).
- **Non-Goals (for now):**
  - Writing application code or scaffolding a PixiJS/Vite project yet.
  - Guessing company-specific architecture or Expo/product internals before additional `resources/` arrive.

## Key Risks & Edge Cases
- **Outdated PixiJS v7 habits:** Older examples use `beginFill()`, `BaseTexture`, `cacheAsBitmap`, sync `new Application({...})`, or children on `Sprite`. Focus strictly on v8 APIs.
- **Premature or misapplied optimization:** Enabling `cullable = true` when CPU-bound can slow rendering down instead of speeding it up; always profile CPU vs GPU first.
- **Source paste artifact:** Line 8 of [cto-said-before-onboarding.md](../resources/cto-said-before-onboarding.md) merges the `getting-started/intro` URL with link-preview text. Keep `resources/` untouched and document the two distinct official URLs cleanly in [pixijs-v8-cto-study-guide.md](./study/pixijs-v8-cto-study-guide.md).

## Ordered Steps

1. **Phase 0 — Bootstrap & Tracking *(Done)***
   - Initialize workspace docs, `.gitignore`, study guide, and link-only dated logging rules.

2. **Phase 1 — Core Mental Model & v8 Foundations**
   - Study `getting-started/intro`, `concepts/architecture`, `concepts/render-loop`, `concepts/scene-graph`, and key `migrations/v8` changes.
   - Reference: [ARCHITECTURE.md](./ARCHITECTURE.md) and [pixijs-v8-cto-study-guide.md](./study/pixijs-v8-cto-study-guide.md).

3. **Phase 2 — Rendering Performance Mastery *(CTO Priority #1)***
   - Master `concepts/performance-tips`: draw-call batching and draw order, spritesheets and `@0.5x` mobile scaling, `Graphics` vs `Sprite`, `Text` vs `BitmapText`, Mask hierarchy (Rectangle > `Graphics` > `Sprite`), Filter costs (`filters = null`, `filterArea`, `repeatEdgePixels`), Blend Mode grouping, Culling (`cullable`, `cullArea`, `Culler`), Interaction (`interactiveChildren = false`, `hitArea`), `cacheAsTexture`, `RenderGroup`, `RenderLayer`, and GPU GC (`destroy()`, `texture.source.unload()`, `GCSystem`).

4. **Phase 3 — Full v8 Components & Ecosystem**
   - Study `Application`, `Assets` bundles, `TextureSource`/`Texture`, `Sprite` variants (`AnimatedSprite`, `TilingSprite`, `NineSliceSprite`), `Graphics`, `Text` variants (`Text`, `HTMLText`, `BitmapText`), `Mesh`, v8 `ParticleContainer`, `Accessibility`, and `Environments` (`WebWorkerAdapter`, `OffscreenCanvas`).

5. **Phase 4 — Hands-On Verification Labs & Next Resources *(Future — on approval)***
   - Build small offline PixiJS v8 sandboxes to observe draw-call batching, `BitmapText` vs `Text`, mask/filter costs, and `RenderGroup` separation, and integrate upcoming files added to `resources/`.

## Verification
- Cross-check all documented concepts and URLs against [cto-said-before-onboarding.md](../resources/cto-said-before-onboarding.md) and official PixiJS v8 documentation.
- Verify all relative markdown links resolve to existing files.
- Confirm `resources/` remains completely unmodified and `git status` stays clean (with no push in `local-only` mode).
