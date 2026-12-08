# Shared Game Client & Engine Growth Path

How a monthly B2B slot studio shares core front-end architecture across titles—and how you grow from building games into **engine & rendering development**. Back to [`README.md`](../README.md).

## Table of Contents

- [1. Shared Client Core vs. Per-Game Layer](#1-shared-client-core-vs-per-game-layer)
- [2. Safe Contribution Habits in a Shared Codebase](#2-safe-contribution-habits-in-a-shared-codebase)
- [3. Growing Into Engine & Rendering Development](#3-growing-into-engine--rendering-development)
- [Glossary](#glossary)

---

## 1. Shared Client Core vs. Per-Game Layer

Releasing a new slot title every month is only sustainable when every game reuses a battle-tested core:

| Layer | Shared Game Client (Maintained Across All Titles) | Per-Game Module (Built per Monthly Title) |
| :--- | :--- | :--- |
| **Networking & State** | RGS client (`/init`, `/spin`, retries, `Idempotency-Key`), `GameStateMachine`, jurisdiction flags, Reality Check, `postMessage` bridge | Game-specific bonus action payloads (e.g., Pick-and-Win or Hold & Win steps) |
| **Stage & Layout** | Responsive dual-orientation stage, DPR scaling, `webglcontextlost` recovery, `PausableTimerManager`, loading bar | Theme background art, custom bonus backdrops, mood transitions |
| **Reels & UI** | Base `ReelColumn` scroll/bounce engine, standard HUD shell (`SPIN`, `BET`, `AUTO`, `TURBO`, `INFO`), `Intl.NumberFormat` | Grid size (`5×3`, `6×4`), symbol animations (Spine/frames), payline/cluster overlays, custom bonus scenes |
| **Audio & Tools** | Sound manager, iOS unlock, mute/visibility hooks, asset normalization scripts | Game-specific music & SFX audio sprites |

---

## 2. Safe Contribution Habits in a Shared Codebase

A breaking change in a shared package can break 10 live or upcoming games at once:
- **Keep core modules config-driven:** Add optional settings or strategy hooks (e.g., `reelBouncePreset`, `customWinPresenter`) instead of hardcoding `if (gameId === '...')` inside the shared engine.
- **Preserve backwards compatibility:** Keep existing public TypeScript interfaces and default config values intact so older titles build without edits.
- **Write small, focused PRs:** Separate a shared-client fix or enhancement from a single game's art/feature PR so Serhii can review shared changes cleanly.
- **Add unit tests for shared changes:** Every shared helper (formatter, FSM, reel math, storage guard) should ship with Vitest coverage.

---

## 3. Growing Into Engine & Rendering Development

Your screening notes mention moving from game development into **engine development / rendering**. Build toward that step deliberately:
1. **Master PixiJS v8 internals (`p2-pixijs-mastery`):** Understand batching limits, GPU texture uploads, `GraphicsContext`, `BitmapText`, object pooling, and draw-call profiling inside [`phase-1-guide.md`](../../p2-pixijs-mastery/phase-1-guide.md).
2. **Profile real bottlenecks:** Use Chrome DevTools Performance flamegraphs and WebGL draw-call telemetry to prove *why* a frame spiked (GC pause vs. shader pass vs. texture upload) before optimizing.
3. **Learn custom shaders & filters:** Understand vertex/fragment shaders in PixiJS v8 (`GlProgram` / `GpuProgram` / `Filter`) for lightweight custom glows, coin trails, or distortion effects without heavy `RenderTarget` chains.
4. **Improve developer tooling:** Build or refine asset-packing scripts, Vite build optimizations, and automated visual/flow test harnesses that speed up the whole team.

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **Strategy Hook** | A clean interface or callback allowing each game to customize one behavior (like win highlighting) without duplicating the whole engine. |
| **Shader** | Small GPU program controlling how pixels and vertices render (used for glows, blurs, and visual effects). |
| **Flamegraph** | Performance chart showing how much CPU time each function took during a recorded frame. |
