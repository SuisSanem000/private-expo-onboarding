# Response 013 — What Is a Payline?

**Date:** 2026-11-24

---

## What Is a **Payline**?

A **Payline** is a predefined path across the 5×3 reel grid (1 cell per reel, from left to right) where matching symbols award a payout.

### Simple Visual Examples (out of your 20 Paylines)

In a **5 Reels × 3 Rows** grid (`row 0 = top`, `row 1 = middle`, `row 2 = bottom`):

- **Payline 1 (`[1, 1, 1, 1, 1]` — Straight Middle):**
  ```text
  ·  ·  ·  ·  ·
  ■  ■  ■  ■  ■   ← 3, 4, or 5 matching symbols starting from Reel 1 win!
  ·  ·  ·  ·  ·
  ```
- **Payline 4 (`[0, 1, 2, 1, 0]` — V-Shape):**
  ```text
  ■  ·  ·  ·  ■
  ·  ■  ·  ■  ·
  ·  ·  ■  ·  ·
  ```

### How It Works in `Royal Jewel Vault` (`game/src/core/evaluator.ts`)
- There are **20 fixed paylines** (straight lines, V-shapes, diagonals, zigzags).
- A line wins when **3, 4, or 5 matching symbols** (or `WILD`s substituting for them) land consecutively **starting from the leftmost reel (Reel 1)**.
- When you win, the game draws colored lines along each winning payline and highlights the winning cells with `symbol_overlay.png`.
