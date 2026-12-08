# First 30 Days Onboarding Checklist

Practical ramp-up plan and high-signal questions for your first month at **EXCO Game Studio**. Back to [`README.md`](../README.md).

## Table of Contents

- [1. Week 1 — Environment, Codebase & First Run](#1-week-1--environment-codebase--first-run)
- [2. Week 2 — First Feature & Asset-to-Server Flow](#2-week-2--first-feature--asset-to-server-flow)
- [3. Weeks 3–4 — Ownership, QA & Shared Client Value](#3-weeks-34--ownership-qa--shared-client-value)
- [4. Smart Questions to Ask Early](#4-smart-questions-to-ask-early)
- [Glossary](#glossary)

---

## 1. Week 1 — Environment, Codebase & First Run

- [ ] Get repository access, package registry/VPN credentials, and local build instructions running cleanly.
- [ ] Run at least **two existing EXCO slot titles** locally and inspect their folder structure, PixiJS version, bundler (Vite/Webpack), and test setup.
- [ ] Trace one complete spin from button click → RGS request → server payload → reel stop → win presentation.
- [ ] Review EXCO's **Git branching, PR review, and CI/CD** rules so every commit follows studio standards.
- [ ] Read [`pixijs-v8-rendering-and-performance.md`](../03-pixijs-and-animation-craft/pixijs-v8-rendering-and-performance.md) and finish the hands-on labs in [`p2-pixijs-mastery`](../../p2-pixijs-mastery/phase-1-guide.md).

---

## 2. Week 2 — First Feature & Asset-to-Server Flow

- [ ] Pick up your first scoped ticket (a UI panel, symbol win animation, paytable update, or small bonus step).
- [ ] Compare one Figma game spec against the exported assets (atlases, Spine files, bitmap fonts, audio sprites) to learn the team's exact handoff format.
- [ ] Verify how EXCO handles **mobile portrait vs. desktop landscape** layouts, DPR scaling, and operator launch parameters (`currency`, `locale`, jurisdiction flags).
- [ ] Check how unfinished rounds (disconnect mid-bonus) and `Idempotency-Key` / round IDs are tested against the dev RGS.

---

## 3. Weeks 3–4 — Ownership, QA & Shared Client Value

- [ ] Own a small feature or mini-game section from Figma review to QA sign-off, testing on real mobile hardware (or device throttling) before raising a PR.
- [ ] Spot **one small friction point** in the shared client or asset workflow (e.g., repeated boilerplate, missing TypeScript guard, or unoptimized asset export) and propose a clean PR improvement.
- [ ] Review live-title support workflows: how operator bug reports include round IDs, browser logs, and replay payloads.

---

## 4. Smart Questions to Ask Early

Asking clear, specific questions in Week 1 saves days of guessing:

| Who to Ask | High-Signal Questions |
| :--- | :--- |
| **Serhii (Head of Engineering)** | <ul><li>Which PixiJS v8 version, animation tools (GSAP / Spine / custom), and shared client packages are standard across new titles?</li><li>Where is the clean boundary between the shared game engine and per-game code?</li><li>What are our top performance targets (max draw calls, texture memory budget, mobile FPS target)?</li><li>How do we mock or replay RGS responses during local front-end development?</li></ul> |
| **Art / Figma Designers** | <ul><li>What virtual stage dimensions (desktop & mobile) and safe-area margins do you design against?</li><li>Are symbols and UI exported via TexturePacker / Spine, or should front end run an atlas/optimization script?</li><li>Which win tiers (`Big` / `Mega` / `Super`) and anticipation triggers should every title share?</li></ul> |
| **Math / Backend Engineers** | <ul><li>Where do paytable, reel strips, and currency rounding rules live (server `/init` payload vs. static config)?</li><li>What exact error codes and unfinished-round payloads can the RGS return on `/init` or `/spin`?</li><li>How does QA force specific outcomes (Scatters, Bonus, Max Win) in staging?</li></ul> |

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **Spine** | 2D skeletal animation tool widely used in slot games for smooth character, symbol, and win animations exported as JSON + texture atlas. |
| **TexturePacker** | Tool that packs many individual images into a single spritesheet atlas and JSON descriptor to cut draw calls and HTTP requests. |
| **Staging RGS** | Non-production test game server used by developers and QA to simulate spins, bonuses, and error states safely. |
