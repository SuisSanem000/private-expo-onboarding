# Why the 3 Gems in the Middle Row Did Not Count as a Win

Date: 2026-11-25

## Question
Looking at a spin showing **Green (Emerald)**, **Blue (Sapphire)**, and **Red (Ruby)** in Reels 2, 3, and 4 of the middle row—shouldn't those 3 gems count as a win?

## Answer
No, for two standard slot-machine rules (as implemented in [`game/src/core/evaluator.ts`](../../../game/src/core/evaluator.ts)):

1. **Symbols Must Match:** The 3 gems in the screenshot are **different symbols** (`HIGH_EMERALD`, `HIGH_SAPPHIRE`, `HIGH_RUBY`), not 3 of the same gem. A winning line requires **3+ identical symbols** (with `WILD` able to substitute for any missing match).
2. **Paylines Start from Reel 1 (Leftmost Reel):** Even if Reels 2, 3, and 4 all showed 3 identical Red Rubies, a regular payline win must start at **Reel 1** (`col 0`) and run consecutively left-to-right (`Reel 1 → Reel 2 → Reel 3...`). Here, Reel 1 middle row has `J`. (Only `SCATTER` pays anywhere without starting from Reel 1.)

Meanwhile, the highlighted **`J` – `J` – `J`** *did* win because it started on Reel 1 (`row 1`), continued to Reel 2 (`row 2`), and Reel 3 (`row 2`) along **Payline #9** (`[1, 2, 2, 2, 1]`), paying `2.00` credits (`Bet 10 / 10 × 2 = 2.00`).
