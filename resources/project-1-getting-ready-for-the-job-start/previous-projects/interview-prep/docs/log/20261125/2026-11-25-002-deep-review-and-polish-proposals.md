# Response 002 — Deep Workspace Review & Minimal Polish Proposals

**Date:** 2026-11-25  
**Scope Reviewed:** Entire repository (`README.md`, `docs/*`, `resources/notes/*`, `resources/my-information/*`, `game/src/*`, `game/tests/*`, `game/package.json`, `game/index.html`, `game/README.md`) — excluding `slot_game_assets` as requested.  
**Code Changes Made Now:** **None** (proposals only, awaiting your instructions).

---

## 1. Overall Assessment (What Is Already Strong)

The foundation is **clean, compact (~1,350 lines of TS across 13 modular files), and well-aligned** with EXCO's brief and Serhii's screening notes:
- **Strict Logic vs. Rendering Separation:** `game/src/core/` has zero PixiJS/DOM imports and clean unit tests (`10/10` passing).
- **Complete Base + Bonus Loop:** 5×3 grid, 20 paylines, Wilds, Scatters, Free Spins bonus with escalating multipliers, re-triggers, and clean return to base `IDLE`.
- **Clean Repo Separation:** Your private prep repo and public `royal-jewel-vault-slot` repo are 100% decoupled.

However, a line-by-line review uncovered **5 subtle gameplay/UI timing bugs** that an experienced slot engineer (Serhii) could spot while playing, plus **4 small, high-impact visual polishes** that require zero architectural changes.

---

## 2. Group A — Subtle Bugs Worth Fixing (Highly Recommended, ~40 Lines Total)

### Fix #1 — Stop "Bonus Spoiler" Before Reels Land (`GameController.ts`)
- **What happens now:** In `executeSpin()`, `engine.spin()` computes the outcome immediately, and `updateHud(..., result.bonusState)` is called *before* `spinReels()`. When you hit 3+ Scatters (or click `DEMO BONUS`), the purple **`FREE SPINS: 8`** header bar pops up **at the start of the spin**, spoiling the bonus ~1.5 seconds before the reels actually land! Similarly, during Free Spins, the multiplier and bonus win counter jump *before* the reels stop.
- **Minimal fix (~8 lines):** Pass the *pre-spin* bonus state to `updateHud` while reels are spinning, and only reveal the new `result.bonusState` *after* the reels stop. *(Remember EXCO's JD specifically mentions: "making sure results display correctly"!) *

### Fix #2 — Fix 2-Scatter Anticipation Highlight Timing (`ReelGridView.ts`)
- **What happens now:** Inside `spinTo()`, `this.columns.map(...)` runs synchronously at `t = 0ms`. So when 2+ Scatters are in the result:
  1. The golden anticipation border appears **immediately when the spin starts** (another spoiler before reels 1 & 2 have landed).
  2. Each loop iteration overwrites the previous border, and when **Reel 1** stops at `520ms`, `onReelStop` calls `anticipationGraphics.clear()`, erasing the anticipation glow *before* Reels 3, 4, or 5 even get their suspense moment!
- **Minimal fix (~12 lines):** Trigger `showAnticipation(nextCol)` inside each reel's `onLand` callback **only after** 2 Scatters have visibly landed on stopped reels, moving the golden glow across each remaining spinning reel until it stops.

### Fix #3 — Fix Rolling `WIN` Counter Tween Leak (`HudView.ts`)
- **What happens now:** `setWin()` calls `gsap.killTweensOf(this)`, but the GSAP tween actually targets a local `const counter = { v: ... }` object—so the old tween is **never killed**. If you win `50.00` and quickly spin again within `0.65s`, `WIN` resets to `0.00` and then the old animation overwrites it back to `50.00` mid-spin.
- **Minimal fix (~4 lines):** Tween a persistent `this.winCounter` field and call `gsap.killTweensOf(this.winCounter)`.

### Fix #4 — Block Click-Through & `Space` Leaks When Modals Are Open (`main.ts`, `Overlays.ts`, `HudView.ts`)
- **What happens now:**
  1. Pressing `Space` while the **`INFO` (Paytable)** modal is open spins the reels behind the modal instead of closing the modal.
  2. `ModalBanner` (`ROYAL FREE SPINS!`, `BIG WIN!`, `BONUS COMPLETE!`) doesn't set `eventMode = 'static'` on its dark backdrop, allowing clicks to pass through to HUD buttons underneath.
  3. `DEMO BONUS` stays full-brightness during Free Spins instead of dimming like `+`/`-`.
- **Minimal fix (~10 lines):** Close Paytable on `Space`/`Escape` when open; add `backdrop.eventMode = 'static'` on `ModalBanner`; dim `DEMO BONUS` whenever spin/bonus is active.

### Fix #5 — Match Paytable Rule Text to Exact Multiplier Code (`Overlays.ts` & Docs)
- **What happens now:** `PaytableModal` says *"Consecutive wins step multiplier up from 1x → 2x → 3x → 5x"*, whereas `slotEngine.ts` keeps the multiplier stepped up on **every** winning bonus spin without resetting on a non-winning spin (a persistent progressive multiplier, which is more fun!).
- **Minimal fix (1 line + doc sync):** Change `"Consecutive wins"` to `"Each winning spin"` so the paytable rules match the engine 100% if Serhii compares them.

---

## 3. Group B — Minimal UI & Visual Polishes (Optional, High "Wow" Per Line)

### Polish #6 — Loading Text / Bar Before Assets Appear (`SlotStage.ts` / `main.ts`)
- **Why:** On first visit to the GitHub Pages URL, ~2.2 MB of PNGs load over the network for ~0.5–1.5s while the center of the stage is empty.
- **Minimal polish (~10 lines):** Show a clean centered `"LOADING ASSETS..."` gold label while `loadGameTextures()` resolves, then swap in the reels & HUD smoothly.

### Polish #7 — Winning Symbol Scale Pop + Non-Winning Symbol Dim (`ReelColumn.ts` / `ReelGridView.ts`)
- **Why:** Currently, wins draw payline lines and pulse `symbol_overlay.png`, while all 15 symbols stay at the same brightness/scale.
- **Minimal polish (~18 lines):** Slightly dim non-winning symbols (`alpha = 0.45`) and give winning symbols a subtle GSAP pulse alongside the `symbol_overlay.png` frame, restoring `alpha = 1` on clear. Real casino slots all do this because it makes winning lines instantly readable.

### Polish #8 — Visual Paytable With Actual Symbol Icons & Payout Numbers (`Overlays.ts`)
- **Why:** `INFO` currently opens a plain text list (`High Symbols: Ruby > Sapphire...`) with no symbol images and no payout numbers (`3x / 4x / 5x`).
- **Minimal polish (~35 lines):** Render a clean 2-column visual grid inside `PaytableModal` using the loaded symbol textures + exact `PAYTABLE` multipliers from `config.ts`. Uses the provided art twice and looks like a genuine slot info screen.

### Polish #9 — Expose `TURBO` Button in HUD (`HudView.ts` / `GameController.ts`)
- **Why:** `ReelGridView.spinTo(grid, turbo)` **already implements** fast `turbo` timings, and `docs/plan/PLAN.md` mentioned Turbo mode, but there is no `TURBO` button on the HUD yet.
- **Minimal polish (~15 lines):** Add a compact `TURBO` toggle button next to `AUTO` in the HUD so evaluators can test rapid spins effortlessly.

---

## 4. Group C — Documentation & Public Repo Sync

### Sync #10 — Update Tests, Docs & Standalone Public Repo (`royal-jewel-vault-slot`)
- Add 1–2 unit/flow assertions covering Fix #1 (no bonus HUD spoiler before `spinReels` resolves).
- Align minor stale filenames in `docs/plan/PLAN.md` (note it as initial plan vs. final `SlotStage.ts`).
- Copy any approved `game/` changes to `SuisSanem000/royal-jewel-vault-slot` via a temporary `/tmp` clone (keeping **zero** Git remote connection between the two repos) so your live GitHub Pages demo gets all polishes automatically.

---

## How to Reply Next

Just tell me which numbers you want me to execute—for example:
- **`"do all (1 to 10)"`** *(recommended — keeps everything minimal, surgical, and ~110 lines total)*
- **`"do Group A only (1 to 5 + 10)"`** *(bugs & sync only)*
- Or pick specific numbers (e.g., `"do 1, 2, 3, 4, 5, 7, 8, 10"`).
