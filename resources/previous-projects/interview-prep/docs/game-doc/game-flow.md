# Game Flow Quick Summary — Royal Jewel Vault

Play live: https://suissanem000.github.io/royal-jewel-vault-slot/

---

## 1. State Flow (At a Glance)

```text
BOOT ──> IDLE (1,000 credits, Bet 10)
          ├─ SPIN / Space ──> SPINNING ──> (STOP / Space = Quick Stop)
          └─ Reels land ──> EVALUATING
                              ├─ No win ──> IDLE
                              ├─ Win ─────> WIN_PRESENTATION (lines + frames + Big/Mega Win ≥10×/25×) ──> IDLE
                              └─ 3+ SCATTER ──> BONUS_INTRO ──> BONUS_ACTIVE (8/10/12 Free Spins, 1x→5x) ──> BONUS_OUTRO ──> IDLE
```

---

## 2. Controls & Flow Summary

1. **Start (`IDLE`):** `1,000` balance, `10` default bet (`-`/`+`: `10, 20, 50, 100, 200, 500`). `INFO` opens Paytable & Rules; `SFX ON` toggles Web Audio.
2. **Spin (`SPINNING` → `EVALUATING`):** `SPIN` or `Space` deducts bet and spins 5×3 reels; `STOP` or `Space` mid-spin triggers **Quick Stop**. Two early Scatters light up a gold anticipation glow on remaining reels.
3. **Wins (`WIN_PRESENTATION`):** Colored paylines, pulsing gold-and-ruby frames, sparkles, and rolling `WIN` counter (`BIG WIN!` at ≥10× bet, `MEGA WIN!` at ≥25×).
4. **Bonus (`DEMO BONUS` or 3+ Scatters):** Awards `8 / 10 / 12` Free Spins with a progressive win multiplier (`1x → 2x → 3x → 5x` on winning bonus spins) and Scatter re-triggers, ending with `BONUS COMPLETE!`.
5. **Safety & Shortcuts:**
   - **`AUTO` / `TURBO`:** Continuous auto-spins / faster reel stops.
   - **`RESET` / `STOP ALL`:** Always active; turns into **`STOP ALL`** during `AUTO` or `BONUS` to abort everything immediately and reset to `1,000` / `10`.
   - **`REFILL +1000`:** Appears when idle and balance is below your current bet.

---

## 3. Slot Game Dictionary (Plain-English Glossary)

| Term | Simple Meaning |
| :--- | :--- |
| **Reel** | One vertical spinning column of symbols (our game has **5 reels**, left to right). |
| **Row** | One horizontal line across the reels (our game has **3 rows**: top, middle, bottom). |
| **Grid (5×3)** | The 5 columns × 3 rows = 15 symbol slots shown on screen. |
| **Symbol** | Each picture on the reels (gems, letters, Wild, or Scatter). |
| **High / Low Symbols** | **High** = the 4 gem colors: **Ruby** (red), **Sapphire** (blue), **Emerald** (green), **Amethyst** (purple); **Low** = card letters (`A`, `K`, `Q`, `J`) that pay smaller amounts. |
| **WILD** | **Looks like:** Crimson-red & gold shield (`WILD — SUBSTITUTES ALL`). **Role:** Joker symbol that substitutes for any regular gem or letter to complete a winning line. |
| **SCATTER** | **Looks like:** Royal-purple & gold shield (`BONUS — FREE SPINS`). **Role:** Counts **anywhere** on the screen (no payline needed); 3+ starts Free Spins. |
| **Payline** | A predefined path across the 5 reels (straight, V-shape, zigzag). Landing 3+ matching symbols from Reel 1 along a payline wins. |
| **Paytable** | The rules/payout chart (shown when you click **`INFO`**) explaining how much each symbol pays. |
| **Balance** | Your current total credits (starts at `1000.00`). |
| **Bet** | How many credits you spend per base spin (`1`, `2`, `5`, `10`, `20`, or `50`). |
| **HUD (Heads-Up Display)** | The bottom control bar showing `BALANCE`, `BET`, `WIN`, and all buttons (`SPIN`, `AUTO`, `INFO`, `SFX`, `DEMO BONUS`). |
| **Free Spins (Bonus Round)** | Free spins awarded by 3+ Scatters (`8`, `10`, or `12` spins) that do **not** deduct from your balance. |
| **Progressive Multiplier** | A win booster (`1x → 2x → 3x → 5x`) during Free Spins that increases after each winning bonus spin. |
| **Re-trigger** | Landing 3+ Scatters *during* Free Spins to win extra Free Spins on top of the ones left. |
| **Anticipation** | The golden glow + brief suspense pause on remaining reels when 2 Scatters have already landed. |
| **Quick Stop** | Clicking `STOP` (or pressing `Space`) while reels are spinning to land them immediately. |
| **Auto-Spin** | Hands-free mode (`AUTO`) that keeps spinning automatically until you turn it off or run out of credits. |
| **Symbol Overlay** | The ornate gold-and-ruby frame (`symbol_overlay.png`) that pulses around winning symbols. |
| **Big Win / Mega Win** | Celebration banners triggered when a single spin wins `≥ 10×` bet (**Big Win**) or `≥ 25×` bet (**Mega Win**). |
| **RNG** | *Random Number Generator*—picks random reel stop positions locally on each spin. |
