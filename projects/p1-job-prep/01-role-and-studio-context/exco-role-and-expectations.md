# EXCO Game Studio — Role & Expectations

What **EXCO Game Studio** expects from you as a **Front End Game Developer**, grounded in [`previous-emails.md`](../../../resources/project-1-getting-ready-for-the-job-start/previous-projects/interview-prep/resources/notes/previous-emails.md) and [`notes-I-took-during-screening-interview.md`](../../../resources/project-1-getting-ready-for-the-job-start/previous-projects/interview-prep/resources/notes/notes-I-took-during-screening-interview.md). Back to [`README.md`](../README.md).

## Table of Contents

- [1. Studio Model & Monthly Cadence](#1-studio-model--monthly-cadence)
- [2. Core Day-to-Day Responsibilities](#2-core-day-to-day-responsibilities)
- [3. The Ownership Mindset](#3-the-ownership-mindset)
- [4. Growth Path: Game Front End to Engine Development](#4-growth-path-game-front-end-to-engine-development)
- [Glossary](#glossary)

---

## 1. Studio Model & Monthly Cadence

- **B2B iGaming Studio:** EXCO develops online slot games and distributes them to online casino operators worldwide.
- **Monthly Release Rhythm:** New slot titles ship every month across a growing portfolio, which means speed, reusable patterns, and clean polish matter just as much as raw coding ability.
- **Key People & Collaboration:** You work closely with **Serhii Somin** (Head of Engineering), **Jeremie** (CFO/Admin), artists/Figma designers, math/backend engineers, and QA.

---

## 2. Core Day-to-Day Responsibilities

From Jeremie's role outline, your core job covers six connected areas:

| Area | What It Means in Practice |
| :--- | :--- |
| **1. End-to-End Title Delivery** | Build new slot front ends from art & Figma designs through launch on both mobile and desktop browsers. |
| **2. Reels, Animations & Bonuses** | Implement smooth reel spins, anticipation states, win celebrations, Free Spins, and special bonus mechanics. |
| **3. Art & Sound Integration** | Prepare, audit, and wire symbol sprites, Spine/frame animations, UI chrome, and audio so every spin feels crisp and cohesive. |
| **4. Server & Maths Connection** | Connect the client cleanly to EXCO's game server and math payloads so every outcome, balance change, and edge case displays accurately. |
| **5. Testing, Polish & Live Support** | Catch visual, state, and mobile-device bugs before release, and help resolve issues reported on live titles. |
| **6. Shared Game Client** | Improve shared client modules so each monthly title takes less time and has fewer regressions. |

---

## 3. The Ownership Mindset

During your screening call, Serhii highlighted two traits he values most:

> *"We need someone to take ownership of a game—to be proactive with assets and understanding game logic."*

What **proactive ownership** looks like on the job:
- **Inspect assets early:** Do not wait for QA to discover oversized PNGs, inconsistent filenames, missing states, or blurry mobile scaling. Audit designer exports on day one (see [`figma-to-pixijs-and-asset-pipeline.md`](../04-assets-figma-and-audio-pipeline/figma-to-pixijs-and-asset-pipeline.md)).
- **Verify game math, not just visuals:** Read the math sheet and paytable before coding. Confirm edge cases (e.g., `WILD` substitution rules, scatter re-triggers, bonus multipliers, rounding) match the server spec.
- **Think like a player on a mid-range phone:** Test portrait/landscape layouts, quick stops, slow networks, and tab switches yourself before handing a build to QA.

---

## 4. Growth Path: Game Front End to Engine Development

Your screening notes also map out a clear progression inside EXCO:

1. **Stage 1 — Ship Games on Existing Engine:** Build games on top of EXCO's engine/client stack using PixiJS, Vite, TypeScript, and animations.
2. **Stage 2 — Strengthen Shared Client:** Extract reusable reel, HUD, state, and bonus patterns to accelerate monthly launches.
3. **Stage 3 — Engine & Rendering Development:** Move deeper into rendering pipelines, PixiJS v8 performance optimization, custom shaders, and studio tooling alongside Serhii (see [`shared-game-client-and-engine-path.md`](../06-shared-client-testing-and-live-ops/shared-game-client-and-engine-path.md)).

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **Shared Game Client** | Reusable core front-end library (reels, HUD, RGS networking, audio, FSM) shared across all slot games in a studio. |
| **Paytable** | The rules table showing how much each symbol combination pays for a given bet. |
| **Vite** | Fast modern front-end build tool and dev server used for TypeScript and PixiJS apps. |
