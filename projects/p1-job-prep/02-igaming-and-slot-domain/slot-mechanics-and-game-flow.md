# Slot Mechanics & Game Flow Architecture

Core slot mechanics you will implement across monthly titles and how to structure rock-solid client game flow. Back to [`README.md`](../README.md).

## Table of Contents

- [1. Core Grid & Evaluation Mechanics](#1-core-grid--evaluation-mechanics)
- [2. Common Bonus Round Patterns](#2-common-bonus-round-patterns)
- [3. Guarded Finite State Machine (FSM)](#3-guarded-finite-state-machine-fsm)
- [4. Spoiler-Free Reveal & Async Cancellation](#4-spoiler-free-reveal--async-cancellation)
- [Glossary](#glossary)

---

## 1. Core Grid & Evaluation Mechanics

Beyond a standard `5×3` 20-payline grid, studios rotate through several core slot engines:

| Mechanic | How Wins Are Scored | Front-End Implications |
| :--- | :--- | :--- |
| **Fixed Paylines** | Matching symbols along defined row paths left-to-right (e.g., 10, 20, or 40 lines). | Draw payline paths sequentially or pulse winning cells with frame overlays. |
| **Ways to Win (`243` / `1024`)** | Matching symbols on adjacent reels from reel 1 (`3 × 3 × 3 × 3 × 3 = 243`). | Highlight all winning cells across matching columns without drawing line zigzags. |
| **Cluster Pays & Cascades** | `5+` orthogonally connected symbols explode; new symbols drop in from above. | Requires gravity drop tweens, explosion particles, and multi-step cascade sequences per single spin! |
| **Special Wilds** | `Expanding` (fills whole reel), `Sticky` (locks across respins), `Walking` (shifts each spin), `Multiplier Wilds`. | Track persistent wild layers separately above spinning base reels so they stay anchored cleanly. |
| **Scatters & Anticipation** | Pay or trigger bonuses anywhere on the grid (often `3+`). | When `2` Scatters land early, trigger golden border glow + rising audio tension on remaining reels. |

---

## 2. Common Bonus Round Patterns

- **Free Spins:** Player gets `N` free spins, often with progressive multipliers (`1× → 2× → 3× → 5×`), extra wilds, and **re-triggers** (`+N` spins if Scatters land again).
- **Hold & Win (Respins):** Bonus symbols lock in place with cash/jackpot values; player gets `3` respins that reset to `3` whenever a new bonus symbol lands until the grid is full or respins hit `0`.
- **Pick-and-Win:** Interactive bonus screen where the player clicks chests/gems to reveal prizes or multipliers (note: in regulated slots, the server often pre-determines or validates each pick sequentially!).
- **Bonus Buy / Feature Ante:** Optional button letting players pay e.g. `100× bet` to trigger Free Spins directly (disabled in UKGC and restricted regions).

---

## 3. Guarded Finite State Machine (FSM)

Never manage slot flow with scattered boolean flags (`isSpinning`, `isBonus`, `isAnimating`). Use an explicit FSM with an `ALLOWED_TRANSITIONS` table (just like [`Royal Jewel Vault`](../../../resources/project-1-getting-ready-for-the-job-start/previous-projects/interview-prep/docs/game-doc/architecture-and-code-walkthrough.md)):

```text
BOOT ──► IDLE ──► SPINNING ──► EVALUATING ──► WIN_PRESENTATION ──► IDLE
                                   │                  │
                                   ▼                  ▼
                              BONUS_INTRO ──► BONUS_ACTIVE ──► BONUS_OUTRO ──► IDLE
```

**Why this prevents live bugs:**
- **Single source of truth for UI controls:** Bet `-`/`+`, `SPIN`, `AUTO`, `INFO`, and `BONUS BUY` read directly from the current FSM state—impossible to change bet mid-spin or trigger two spins at once.
- **Fail loudly in dev/tests:** Illegal transitions throw an immediate error during Vitest flow tests rather than corrupting player balance or hanging reels.

---

## 4. Spoiler-Free Reveal & Async Cancellation

- **Spoiler-Free Rule:** Even though `/spin` returns the final `grid`, `totalWin`, and `bonusTrigger` immediately when the reels start spinning, **never update the Balance, Win counter, or Bonus banner until the reels visually land**.
- **Async Cancellation (`runId` / `AbortController`):** Players press **Quick Stop (`STOP`)**, toggle **Autoplay off**, or lose connection mid-animation.
  - Give every spin/sequence a monotonically increasing `runId`.
  - Check `if (runId !== this.activeRunId) return;` after every `await` (reel landing, win delay, bonus intro modal).
  - Pair with `forceStop()` that kills active GSAP tweens (`gsap.killTweensOf`) and clears pending timers so a cancelled sequence never mutates a later spin.

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **Cascade / Tumble** | Mechanic where winning symbols disappear and new symbols drop into the empty spaces within the same spin. |
| **Re-Trigger** | Winning additional Free Spins while already inside a Free Spins bonus round. |
| **Cancellation Token (`runId`)** | An incrementing ID checked after async animation steps to abort stale timers or transitions cleanly on Quick Stop or Reset. |
