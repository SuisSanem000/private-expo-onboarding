# Project 1 Implemented — EXCO Game Studio Job-Start Preparation Library

Reviewed all Project 1 resources inside [`resources/project-1-getting-ready-for-the-job-start/`](../../../../resources/project-1-getting-ready-for-the-job-start/) and implemented the complete topic-separated study library inside [`projects/p1-job-prep/`](../../../p1-job-prep/).

## Table of Contents

- [1. Master Hub & Topic Structure](#1-master-hub--topic-structure)
- [2. Key Sources Reviewed](#2-key-sources-reviewed)
- [3. Verification & Git Branch Status](#3-verification--git-branch-status)
- [4. Next Step](#4-next-step)
- [Glossary](#glossary)

---

## 1. Master Hub & Topic Structure

Start here: [`projects/p1-job-prep/README.md`](../../../p1-job-prep/README.md) (recommended reading order, role snapshot, and bridge from `Royal Jewel Vault` to EXCO production).

| Folder | Guides Created | Key Focus |
| :--- | :--- | :--- |
| [`01-role-and-studio-context/`](../../../p1-job-prep/01-role-and-studio-context/) | [`exco-role-and-expectations.md`](../../../p1-job-prep/01-role-and-studio-context/exco-role-and-expectations.md)<br>[`first-30-days-onboarding-checklist.md`](../../../p1-job-prep/01-role-and-studio-context/first-30-days-onboarding-checklist.md) | B2B monthly slot model, ownership mindset, Week 1–4 ramp-up, questions for Serhii & team |
| [`02-igaming-and-slot-domain/`](../../../p1-job-prep/02-igaming-and-slot-domain/) | [`b2b-igaming-ecosystem-and-compliance.md`](../../../p1-job-prep/02-igaming-and-slot-domain/b2b-igaming-ecosystem-and-compliance.md)<br>[`slot-mechanics-and-game-flow.md`](../../../p1-job-prep/02-igaming-and-slot-domain/slot-mechanics-and-game-flow.md) | Studio → RGS → Operator chain, math terms, UKGC/MGA rules, slot mechanics, guarded FSM & cancellation |
| [`03-pixijs-and-animation-craft/`](../../../p1-job-prep/03-pixijs-and-animation-craft/) | [`pixijs-v8-rendering-and-performance.md`](../../../p1-job-prep/03-pixijs-and-animation-craft/pixijs-v8-rendering-and-performance.md)<br>[`animations-gsap-and-game-feel.md`](../../../p1-job-prep/03-pixijs-and-animation-craft/animations-gsap-and-game-feel.md) | PixiJS v8 batching, atlases, `GraphicsContext`, `BitmapText`, zero-GC loops, GSAP & Spine |
| [`04-assets-figma-and-audio-pipeline/`](../../../p1-job-prep/04-assets-figma-and-audio-pipeline/) | [`figma-to-pixijs-and-asset-pipeline.md`](../../../p1-job-prep/04-assets-figma-and-audio-pipeline/figma-to-pixijs-and-asset-pipeline.md)<br>[`game-audio-and-mobile-browser-hardening.md`](../../../p1-job-prep/04-assets-figma-and-audio-pipeline/game-audio-and-mobile-browser-hardening.md) | Proactive asset audits, WebP/mipmaps, dual-orientation & 3× DPR, iOS Web Audio, WebGL recovery, iframe safety |
| [`05-rgs-server-and-maths-integration/`](../../../p1-job-prep/05-rgs-server-and-maths-integration/) | [`rgs-protocol-and-state-recovery.md`](../../../p1-job-prep/05-rgs-server-and-maths-integration/rgs-protocol-and-state-recovery.md) | `/init` & `/spin`, `Idempotency-Key`, retries, unfinished round restore, `postMessage` bridge |
| [`06-shared-client-testing-and-live-ops/`](../../../p1-job-prep/06-shared-client-testing-and-live-ops/) | [`shared-game-client-and-engine-path.md`](../../../p1-job-prep/06-shared-client-testing-and-live-ops/shared-game-client-and-engine-path.md)<br>[`testing-qa-and-live-title-support.md`](../../../p1-job-prep/06-shared-client-testing-and-live-ops/testing-qa-and-live-title-support.md) | Shared client architecture, engine/rendering career path, Vitest testing pyramid, device QA & live triage |

---

## 2. Key Sources Reviewed

- [`notes-I-took-during-screening-interview.md`](../../../../resources/project-1-getting-ready-for-the-job-start/previous-projects/interview-prep/resources/notes/notes-I-took-during-screening-interview.md)
- [`previous-emails.md`](../../../../resources/project-1-getting-ready-for-the-job-start/previous-projects/interview-prep/resources/notes/previous-emails.md)
- [`technical-task-original-email.md`](../../../../resources/project-1-getting-ready-for-the-job-start/previous-projects/interview-prep/resources/notes/technical-task-original-email.md)
- [`Royal Jewel Vault README`](../../../../resources/project-1-getting-ready-for-the-job-start/previous-projects/game-final/README.md) & [`architecture-and-code-walkthrough.md`](../../../../resources/project-1-getting-ready-for-the-job-start/previous-projects/interview-prep/docs/game-doc/architecture-and-code-walkthrough.md)
- All private contact details (phone numbers, personal email addresses, work-permit details) were excluded from the study docs.

---

## 3. Verification & Git Branch Status

- **Markdown & Privacy Check:** Verified all 12 Project 1 files, [`STATE.md`](../../STATE.md), [`PLAN.md`](../../PLAN.md), and this log file for zero broken relative links, zero local machine path leaks, and zero personal contact leaks.
- **`resources/` Check:** Confirmed [`resources/`](../../../../resources/) remains completely unmodified.
- **Git Workflow:** Committed locally on feature branch **`feat/p1-job-prep-docs`** (`Git Mode: local-only` in [`STATE.md`](../../STATE.md) — not pushed).

---

## 4. Next Step

Read through [`projects/p1-job-prep/README.md`](../../../p1-job-prep/README.md) in the suggested order, and tell me whenever you are ready to continue **Project 2 — Phase 2 (`BatchingLab.ts`)** inside [`projects/p2-pixijs-mastery/`](../../../p2-pixijs-mastery/).

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **RGS** | Remote Game Server — backend service owning spin RNG, math evaluation, balance, and round recovery. |
| **FSM** | Finite State Machine — explicit state-transition guard preventing invalid player actions mid-spin. |
