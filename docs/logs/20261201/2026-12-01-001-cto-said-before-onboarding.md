# 2026-12-01-001 — Onboarding Init & CTO PixiJS v8 Plan

- **Date:** `2026-12-01`
- **Order:** `001`
- **Source:** [cto-said-before-onboarding.md](../../../resources/cto-said-before-onboarding.md)
- **Git Mode:** `local-only` *(remote `origin` exists, not pushed)*

---

## 1. What Was Initialized

- **Workspace Entry & State:** Created [Root README.md](../../../README.md), initialized task checklists and status in [STATE.md](../../STATE.md), and updated [Documentation Index](../../README.md).
- **Study Plan (No Code Yet):** Drafted a phased learning roadmap in [PLAN.md](../../PLAN.md) covering PixiJS v8 foundations, CTO priority performance tips, component selection, and optional hands-on verification labs.
- **Mental Model & Glossary:** Documented the PixiJS v8 architecture, frame rendering pipeline (CPU vs. GPU), and 18-term plain-English glossary in [ARCHITECTURE.md](../../ARCHITECTURE.md).
- **CTO Study Guide:** Distilled all 10 areas of PixiJS v8 Performance Tips plus the full 8.x documentation map in [pixijs-v8-onboarding-guide.md](../../pixijs-v8-onboarding-guide.md).
- **Strict Log-Only Chat Rule:** Synced [git-and-logging.md](../../../_agent/rules/git-and-logging.md), [planning-and-communication.md](../../../_agent/rules/planning-and-communication.md), [log-and-sync SKILL.md](../../../_agent/skills/log-and-sync/SKILL.md), and [logs README](../README.md) so every response is saved under `docs/logs/YYYYMMDD/YYYY-MM-DD-NNN-<file-or-topic-slug>.md` and chat outputs **only** the clickable `file://` link.

---

## 2. Summary of CTO Serhii's Note (`cto-said-before-onboarding.md`)

Line 8 of [cto-said-before-onboarding.md](../../../resources/cto-said-before-onboarding.md) has a chat paste artifact that merges the intro URL with preview text. Two distinct PixiJS 8.x guides are recommended:

| Priority | Guide | Key Takeaway |
| :--- | :--- | :--- |
| **#1 (`P0` — Specific)** | [Performance Tips](https://pixijs.com/8.x/guides/concepts/performance-tips) | Learn how batching, draw order, spritesheets, `BitmapText`, mask types, `filterArea`, blend modes, `interactiveChildren`, `RenderGroup`, and GPU texture unloading prevent frame drops and memory leaks. |
| **#2 (`P1` — General)** | [PixiJS v8 Intro & Full Guides](https://pixijs.com/8.x/guides/getting-started/intro) | Build a clean v8 mental model (`pixi.js` single package, async `app.init()`, scene graph, `Assets`, `Graphics` path-then-fill, `RenderLayer`, `Culler`, `GCSystem`) and avoid outdated v7 patterns. |

### Top 5 CTO Priorities to Internalize First

1. **Profile before optimizing:** Distinguish CPU-bound work (deep scene trees, hit-testing, per-frame `Text`/`Graphics` rebuilds) from GPU-bound work (filters, sprite masks, fill rate).
2. **Protect draw-call batching:** Group objects by type (`Sprite/Sprite/Graphics/Graphics`) and by blend mode (`Screen/Screen/Normal/Normal`), and pack sprites into spritesheets (up to 16 textures per batch).
3. **Avoid per-frame CPU/GPU re-uploads:** Use `BitmapText` for changing numbers/HUD text, keep `Graphics` geometry static (or `<= 100` points so it auto-batches), and use `cacheAsTexture(true)` / `RenderGroup` for static or whole-moving subtrees.
4. **Pick cheap masks & bound filters:** Prefer axis-aligned Rectangle masks (scissor rect) > `Graphics` masks (stencil) > `Sprite` masks (filter, very expensive). Always set `filterArea` when known, clear unused filters (`filters = null`), and set `repeatEdgePixels: true` on full-screen `BlurFilter`.
5. **Manage GPU memory & events deliberately:** Stagger bulk texture destruction across frames, use `texture.source.unload()` / `Assets.unload()`, and set `interactiveChildren = false` or `hitArea` on non-interactive/simple containers.

---

## 3. Proposed Learning Phases (from [PLAN.md](../../PLAN.md))

1. **Phase 0 *(Done)*:** Workspace setup, rule sync, mental model, and CTO guide summary.
2. **Phase 1:** Core Foundations (`intro`, `architecture`, `scene-graph`, `render-loop`, `application`, `assets`, `ticker`, `migrations/v8`).
3. **Phase 2 (`P0`):** Performance & Memory deep dive (`performance-tips`, `render-groups`, `render-layers`, `garbage-collection`, `culling`) -> produces a "Symptom -> Bottleneck -> Fix" debugging playbook.
4. **Phase 3:** Scene Objects, `Events`, `Filters`, `Renderers`, and `TypeScript` -> produces a "when to use what" component guide.
5. **Phase 4 *(Optional, on approval)*:** Small local PixiJS v8 DevTools verification labs to observe batching, draw calls, `RenderGroup`, and texture unloading live.
6. **Phase 5:** Ongoing tracks as you add new files to `resources/`.

---

## 4. Open Decisions / Next Steps for You

1. **Approve [PLAN.md](../../PLAN.md):** Confirm whether you want to start **Phase 1** (foundations first) or jump straight to **Phase 2** (`P0` Performance Tips deep dive).
2. **Confirm `Git Mode`:** Currently set to `local-only` (commits stay local). Say if you want to switch to `private-remote` to push to `origin`.
3. **Next Resources:** Drop your next onboarding files into `resources/` whenever ready—each will get its own checklist track and dated log.

---

## 5. Verification

- **Markdown Link Check:** Checked `16` markdown files and `94` relative links -> `0` broken links.
- **Naming Check:** All managed files and folders match `lowercase-with-dashes` (or allowed uppercase doc entry points).
- **`resources/` Boundary:** Verified via `git status -- resources` and `git diff -- resources` -> completely untouched.
- **`Git Mode` (`local-only`):** Committed locally; no `git push` executed.
