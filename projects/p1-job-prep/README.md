# EXCO Game Studio — Job-Start Preparation Library

Master study hub for starting as a **Front End Game Developer** at **EXCO Game Studio**. Built from your screening notes, role brief, technical task, and your existing slot project ([`Royal Jewel Vault`](../../resources/project-1-getting-ready-for-the-job-start/previous-projects/game-final/README.md)).

## Table of Contents

- [1. Role Snapshot](#1-role-snapshot)
- [2. Study Map & Recommended Reading Order](#2-study-map--recommended-reading-order)
- [3. What You Already Proved vs. What Changes at EXCO](#3-what-you-already-proved-vs-what-changes-at-exco)
- [4. Hands-On Coding Companion (Project 2)](#4-hands-on-coding-companion-project-2)
- [Glossary](#glossary)

---

## 1. Role Snapshot

- **Studio:** **EXCO Game Studio** — B2B iGaming studio building slot games distributed to online casino operators, releasing new titles monthly.
- **Role:** Front End Game Developer (remote; working closely with **Serhii Somin**, Head of Engineering, and **Jeremie**, CFO/Admin, plus the wider game, art, and math teams).
- **Core Expectation:** Take end-to-end ownership of a slot game's front end—from Figma/art integration and reel/bonus animations to connecting the Remote Game Server (RGS) and contributing to the shared game client.

---

## 2. Study Map & Recommended Reading Order

Read in order (`1` through `11`), or jump directly to any topic folder:

| Order | Topic Folder & Guide | Focus | Priority | Est. Time |
| :---: | :--- | :--- | :--- | :---: |
| **1** | [`exco-role-and-expectations.md`](01-role-and-studio-context/exco-role-and-expectations.md) | EXCO business model, role duties, ownership mindset, engine path | Must-Read | 6 min |
| **2** | [`first-30-days-onboarding-checklist.md`](01-role-and-studio-context/first-30-days-onboarding-checklist.md) | Week 1–4 ramp-up actions and smart questions for Serhii & team | Must-Read | 7 min |
| **3** | [`b2b-igaming-ecosystem-and-compliance.md`](02-igaming-and-slot-domain/b2b-igaming-ecosystem-and-compliance.md) | Studio → RGS → Operator chain, math terms, UKGC/MGA UI rules | Must-Read | 8 min |
| **4** | [`slot-mechanics-and-game-flow.md`](02-igaming-and-slot-domain/slot-mechanics-and-game-flow.md) | Paylines/ways/clusters, bonus modes, FSM, spoiler-free cancellation | Must-Read | 9 min |
| **5** | [`pixijs-v8-rendering-and-performance.md`](03-pixijs-and-animation-craft/pixijs-v8-rendering-and-performance.md) | PixiJS v8 batching, atlases, `GraphicsContext`, `BitmapText`, zero-GC | Critical | 10 min |
| **6** | [`animations-gsap-and-game-feel.md`](03-pixijs-and-animation-craft/animations-gsap-and-game-feel.md) | Reel strips, anticipation, win tiers/roll-ups, GSAP & Spine | High | 8 min |
| **7** | [`figma-to-pixijs-and-asset-pipeline.md`](04-assets-figma-and-audio-pipeline/figma-to-pixijs-and-asset-pipeline.md) | Proactive asset audits, WebP atlases, dual-orientation & 3× DPR | High | 8 min |
| **8** | [`game-audio-and-mobile-browser-hardening.md`](04-assets-figma-and-audio-pipeline/game-audio-and-mobile-browser-hardening.md) | Web Audio / iOS unlock, WebGL context recovery, iframe safety | High | 8 min |
| **9** | [`rgs-protocol-and-state-recovery.md`](05-rgs-server-and-maths-integration/rgs-protocol-and-state-recovery.md) | `/init` & `/spin`, `Idempotency-Key`, retries, interrupted bonus restore | Critical | 9 min |
| **10** | [`shared-game-client-and-engine-path.md`](06-shared-client-testing-and-live-ops/shared-game-client-and-engine-path.md) | Contributing to a shared monthly slot client and growing into engine work | High | 8 min |
| **11** | [`testing-qa-and-live-title-support.md`](06-shared-client-testing-and-live-ops/testing-qa-and-live-title-support.md) | Vitest pyramid, seeded RNG, device QA matrix, live bug triage | High | 8 min |

---

## 3. What You Already Proved vs. What Changes at EXCO

Your technical task codebase ([`Royal Jewel Vault`](../../resources/project-1-getting-ready-for-the-job-start/previous-projects/game-final/README.md)) and walkthrough ([`architecture-and-code-walkthrough.md`](../../resources/project-1-getting-ready-for-the-job-start/previous-projects/interview-prep/docs/game-doc/architecture-and-code-walkthrough.md)) already match many production patterns:

| Area | Already Built in `Royal Jewel Vault` | New or Deeper at EXCO Production |
| :--- | :--- | :--- |
| **Architecture** | Strict 3-layer split (`core/`, `presentation/`, `controller/`) | Connecting to EXCO's live RGS/math server and shared client packages |
| **PixiJS & Motion** | PixiJS v8 async init, GSAP reel bounce, `BlurFilter` toggle | Strict draw-call batching, `GraphicsContext`, `BitmapText`, object pooling, Spine |
| **Assets & Layout** | `normalize-assets.mjs` WebP atlas, `1280×720` + `820×1060` portrait | Working directly from studio Figma files, designer handoffs, and multi-language fonts |
| **Compliance & QA** | `Intl.NumberFormat`, `?ukgc=1`, `?realityCheckMin`, `33` Vitest tests | Operator iframe `postMessage` bridges, unfinished-round restore, real multi-device QA |

---

## 4. Hands-On Coding Companion (Project 2)

Pair this reading library with live PixiJS v8 performance coding in [`projects/p2-pixijs-mastery/`](../p2-pixijs-mastery/phase-1-guide.md) (Phase 1 is already built and ready to run; Phases 2–5 cover batching, `GraphicsContext`, `BitmapText`, object pooling, culling, and a bug-hunt challenge).

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **B2B iGaming** | Business-to-business casino game development where a studio licenses its games to online casino operators. |
| **RGS** | Remote Game Server — the backend service that computes spin math, tracks player balance, and persists round state. |
| **FSM** | Finite State Machine — a strict set of allowed game states (such as `IDLE` and `SPINNING`) that prevents invalid UI actions. |
| **DPR** | Device Pixel Ratio — the ratio of physical screen pixels to CSS pixels (for example `2×` or `3×` on Retina mobile screens). |
