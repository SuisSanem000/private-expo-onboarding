# Testing, QA & Live Title Support

How to test slot games thoroughly before release and debug live operator reports quickly. Back to [`README.md`](../README.md).

## Table of Contents

- [1. Automated Testing Pyramid for Slots](#1-automated-testing-pyramid-for-slots)
- [2. Manual & Mobile Device QA Matrix](#2-manual--mobile-device-qa-matrix)
- [3. Supporting Live Titles & Triage Workflow](#3-supporting-live-titles--triage-workflow)
- [Glossary](#glossary)

---

## 1. Automated Testing Pyramid for Slots

Follow the clean Vitest + TypeScript pattern proven in [`Royal Jewel Vault`](../../../resources/project-1-getting-ready-for-the-job-start/previous-projects/game-final/README.md):

| Layer | What to Test | How to Keep It Fast & Reliable |
| :--- | :--- | :--- |
| **1. Core Logic / Formatters** | Paytables, currency `Intl.NumberFormat`, jurisdiction flags, FSM transitions, timer pause/resume | Pure TypeScript unit tests with zero DOM or PixiJS imports |
| **2. RGS & Storage Adapters** | `Idempotency-Key` reuse on retry, HTTP timeout handling, unfinished-round parsing, `localStorage` error guards | Mock `fetch` / storage APIs in Vitest |
| **3. Controller & Game Flow** | Complete spin → win → bonus → re-trigger → return to `IDLE`; `STOP ALL` / Quick Stop cancellation; UKGC min spin floor | Run `GameController` against a mock `PresentationAdapter` and deterministic seeded/forced outcomes |
| **4. Static & Build Gates** | Type safety, dead code, bundle health | `tsc --noEmit` + `vite build` on every Pull Request (CI/CD) |

---

## 2. Manual & Mobile Device QA Matrix

Before marking any game feature ready for QA, check every state transition yourself:

- **Control-State Matrix:** Test every button (`SPIN`, `STOP`, `BET -/+`, `AUTO`, `TURBO`, `INFO`, `SOUND`) across **every** state (`IDLE`, low balance `< bet`, `SPINNING`, `WIN_PRESENTATION`, `BONUS_ACTIVE`, and `CONNECTION LOST`).
- **Interruption Tests:**
  - Click `STOP` (Quick Stop) immediately after spinning and right as a bonus triggers.
  - Resize the browser window, zoom in/out (`Ctrl/Cmd + +/-`), and rotate portrait ↔ landscape mid-spin.
  - Hide/minimize the tab during Free Spins and confirm timers, reels, and audio freeze and resume cleanly.
- **Real Mobile Hardware Check:** Desktop DevTools device mode does not catch Safari Web Audio locks, `1×` `BlurFilter` blurriness, iOS notch clipping, or thermal throttling. Always verify on a real phone before launch when possible.

---

## 3. Supporting Live Titles & Triage Workflow

When an operator reports an issue on a live game:
1. **Collect exact context first:** Game ID + version, operator/currency/jurisdiction, device + OS + browser, **Round ID**, and console/network errors.
2. **Reproduce deterministically:** Replay the exact server payload or Round ID in staging so you see the exact grid, balance, and state transition.
3. **Check recent shared-client changes:** If the bug affects multiple titles, inspect recent PRs in the shared client package.
4. **Ship a targeted hotfix + regression test:** Fix the root cause cleanly on a `fix/...` branch, add a Vitest regression test covering that exact payload/state, and verify both `typecheck` and `build`.

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **Mock `PresentationAdapter`** | Fake instant renderer used in Vitest so full game flows run in milliseconds without opening a browser. |
| **Regression Test** | Automated test written for a fixed bug to guarantee the same bug never comes back in future releases. |
| **Round ID** | Unique server identifier for one spin (and any linked bonus) used to audit payouts and debug live issues. |
