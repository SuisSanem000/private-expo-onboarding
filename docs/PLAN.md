# Plan

> Drafted from [cto-said-before-onboarding.md](../resources/cto-said-before-onboarding.md). Waiting for user review and approval before starting Phase 1 study deep-dives or code labs.

---

## Approval Status
- **Status:** Draft — awaiting user approval.

---

## Goal
Get job-ready on PixiJS v8 before onboarding, prioritizing CTO Serhii's focus on rendering performance (`performance-tips`) while building solid mental models across the full PixiJS 8.x documentation, and keeping tasks/state structured for upcoming files in `resources/`.

## Scope & Non-Goals
- **In Scope:**
  - Workspace initialization, state tracking ([STATE.md](./STATE.md)), mental-model architecture ([ARCHITECTURE.md](./ARCHITECTURE.md)), and complete summary of CTO links ([pixijs-v8-onboarding-guide.md](./pixijs-v8-onboarding-guide.md)).
  - Phased PixiJS v8 study notes, debugging playbooks, self-check quizzes, and (once approved) small local verification labs.
- **Non-Goals (for now):**
  - Writing production application code or large demo apps before plan approval.
  - Editing, moving, or renaming anything inside `resources/`.
  - Studying legacy PixiJS v5–v7 APIs beyond `migrations/v8` gotchas.

## Key Risks & Edge Cases
- **Outdated v7 habits:** Web tutorials often show v7 APIs (`new Application(opts)`, `cacheAsBitmap`, `BaseTexture`, `@pixi/*`). *Mitigation:* Cross-check every concept against `8.x` docs and `migrations/v8`.
- **Memorizing rules without mental models:** Knowing "group sprites" without understanding draw calls, batching, or CPU vs. GPU bounds fails in real debugging. *Mitigation:* Pair every tip in Phase 2 with the pipeline model in [ARCHITECTURE.md](./ARCHITECTURE.md).
- **Growing resource drops:** New files will arrive in `resources/`. *Mitigation:* Track each resource file as a dedicated track in [STATE.md](./STATE.md) and dated logs under [logs/README.md](./logs/README.md).

## Ordered Steps — Track 1 (`cto-said-before-onboarding.md`)

1. **Phase 0 — Workspace Init & CTO Summary *(Done)***
   - Initialize workspace docs, enforce log-only chat replies, map PixiJS v8 architecture/glossary, and summarize all 10 `performance-tips` areas + full v8 doc map.
2. **Phase 1 — PixiJS v8 Core Foundations (`P1`)**
   - Study `intro`, `quick-start`, `architecture`, `scene-graph`, `render-loop`, `application`, `assets`, `ticker`, and `migrations/v8`.
   - Deliverable: concise study cheat-sheet + 5–8 self-check questions in a dated log.
3. **Phase 2 — CTO Priority Deep Dive: Performance & Memory (`P0`)**
   - Deep-dive all 10 `performance-tips` sections alongside `render-groups`, `render-layers`, `garbage-collection`, `culling`, `cacheAsTexture`, and `particle-container`.
   - Deliverable: "Symptom -> Bottleneck (CPU/GPU) -> Fix" debugging playbook + profiling checklist.
4. **Phase 3 — Scene Objects, Events, Filters & TypeScript (`P1–P2`)**
   - Cover all 8 `scene-objects` (`container`, `sprite`, `nine-slice-sprite`, `tiling-sprite`, `graphics`, `text`, `mesh`, `particle-container`) plus `events`, `filters`, `renderers`, `typescript`, and `math`/`color`.
   - Deliverable: component selection guide ("when to use what") and common pitfall notes.
5. **Phase 4 — Hands-On Verification Labs *(Optional / On Approval)***
   - Build tiny, isolated PixiJS v8 local experiments to observe batching/draw calls, `Text` vs. `BitmapText`, `RenderGroup` vs. normal `Container`, `Culler`, and texture `unload()` in browser DevTools.
6. **Phase 5 — Ongoing Resource Tracks**
   - Integrate new files added to `resources/` or specific job tasks into new tracks in [STATE.md](./STATE.md) and this plan.

## Verification
- **Docs & Research Checks:** Every technical claim verified against [cto-said-before-onboarding.md](../resources/cto-said-before-onboarding.md) and official `pixijs.com/8.x/guides/*` pages.
- **Link & Naming Checks:** Every relative markdown link across `README.md`, `docs/`, and `_agent/` resolves; all managed filenames use `lowercase-with-dashes` (except standard uppercase entry points).
- **Boundary Checks:** `resources/` remains completely untouched; `Git Mode` (`local-only`) is respected with zero unapproved pushes.
- **Code Labs (when Phase 4 runs):** Typecheck, build, local browser run, and DevTools verification per testing rules.
