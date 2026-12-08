# Architecture & Code Walkthrough — Royal Jewel Vault

This document explains every layer and file in [`game/`](../../game/) so you can walk through the codebase confidently during your technical interview.

---

## 1. High-Level Architecture (3 Strict Layers)

```text
User Input (HUD / Spacebar)
         │
         ▼
┌─────────────────────────────────┐
│  src/controller/GameController  │  Orchestrates async flow & input guards
└───────┬─────────────────┬───────┘
        │                 │
        ▼                 ▼
┌───────────────┐ ┌───────────────────────────┐
│  src/core/    │ │   src/presentation/       │
│  (Pure TS)    │ │   (PixiJS v8 + GSAP)      │
│  ZERO PixiJS  │ │   Implements              │
│  100% tested  │ │   PresentationAdapter     │
└───────────────┘ └───────────────────────────┘
```

**Why this matters for EXCO:**
- EXCO's brief explicitly requires *"Game logic kept separate from rendering and animations"*.
- In real B2B iGaming studios, outcomes come from a remote game server/math engine. Because `GameController` talks to `SlotEngine` for outcomes and to `PresentationAdapter` for visuals, replacing local simulation with a server API does not touch any PixiJS rendering code.
- It also enables automated end-to-end flow tests (`tests/controller/gameFlow.test.ts`) without launching a browser.

---

## 2. Layer 1 — Pure Core Engine (`game/src/core/`)

Every file here has **zero PixiJS or DOM dependencies**.

### `types.ts`
Defines the immutable domain contracts:
- `SymbolId`: 4 High (`HIGH_RUBY`, `HIGH_SAPPHIRE`, `HIGH_EMERALD`, `HIGH_AMETHYST`), 4 Low (`LOW_A`, `LOW_K`, `LOW_Q`, `LOW_J`), plus `WILD` and `SCATTER`.
- `Grid`: Column-major 2D array `SymbolId[5][3]` (`grid[col][row]`), matching how slot reels work vertically.
- `SpinResult`: Everything the renderer needs for one spin (`grid`, `lineWins`, `scatterWin`, `totalWin`, `multiplierApplied`, `triggeredBonus`, `retriggeredFreeSpins`, `bonusCompleted`, `balanceAfter`, `bonusState`).
- `GameState`: `'BOOT' | 'IDLE' | 'SPINNING' | 'EVALUATING' | 'WIN_PRESENTATION' | 'BONUS_INTRO' | 'BONUS_ACTIVE' | 'BONUS_OUTRO'`.

### `config.ts`
Data-driven configuration (easy to tune or swap for a new slot title):
- `REEL_COUNT = 5`, `ROW_COUNT = 3`, `INITIAL_BALANCE = 1000`, `BET_STEPS = [10, 20, 50, 100, 200, 500]`.
- `PAYTABLE`: 3, 4, and 5-of-a-kind multipliers for all regular symbols and pure `WILD` lines.
- `PAYLINES`: 20 fixed left-to-right row-index patterns (e.g., `[1,1,1,1,1]` = middle row, `[0,1,2,1,0]` = V shape).
- `REEL_STRIPS`: 5 virtual reel strips (28 symbols each) controlling symbol weights and bonus frequency.
- `BONUS_MULTIPLIERS = [1, 2, 3, 5]`, `SCATTER_FREE_SPINS = { 3: 8, 4: 10, 5: 12 }`.

### `rng.ts`
- `Rng` interface (`next()`, `nextInt(max)`).
- `MathRng`: Used in live play.
- `SeededRng` (Mulberry32 PRNG): Used in unit tests so any spin sequence is 100% deterministic and reproducible.

### `evaluator.ts`
Pure `evaluateGrid(grid, bet, multiplier)`:
1. **Paylines (Left-to-Right):** For each of the 20 paylines:
   - Finds the first non-`WILD` symbol (stopping if a `SCATTER` breaks the run).
   - Counts leading pure `WILD` matches AND combined `target + WILD` matches.
   - Compares `wildPayout` vs `regularPayout` and awards whichever is higher (standard real-slot rule!).
   - Payout formula: `PAYTABLE[symbol][count] * (bet / 10) * multiplier`, rounded cleanly to 2 decimal places (`roundCredits`) to avoid IEEE-754 floating-point drift (e.g., `0.30000000000000004`).
2. **Scatters (Anywhere):** Scans all 15 cells for `SCATTER`. If `3+` land anywhere, awards scatter payout (`SCATTER_PAYOUTS[count] * bet * multiplier`) and Free Spins (`8 / 10 / 12`).

### `stateMachine.ts`
Explicit guarded `GameStateMachine`:
- Stores an `ALLOWED_TRANSITIONS` map.
- Calling `transition(next)` throws immediately if the transition is illegal (e.g., `IDLE -> BONUS_ACTIVE` is rejected).
- Prevents UI race conditions like double-spinning or changing bets mid-spin.

### `slotEngine.ts`
Pure stateful game math engine:
- **Bet & Balance:** `increaseBet()`, `decreaseBet()` (locked during active bonus), `canSpin()`, `refillCredits()`.
- **Base Spin:** Deducts `bet`, generates a `5×3` grid from `REEL_STRIPS` (or uses `forceBonus` / `customGrid` for demo/tests), evaluates wins, credits `totalWin`, and initializes `BonusState` if `3+` Scatters landed.
- **Free Spins Bonus:** Does not deduct balance; decrements `spinsRemaining`; applies current `multiplier`; steps `multiplier` up (`1x -> 2x -> 3x -> 5x`) after every winning bonus spin; supports **re-triggers** (`+8/10/12` extra spins if 3+ Scatters land during Free Spins); flags `bonusCompleted = true` when `spinsRemaining === 0`.
- **`finishBonus()`:** Resets `BonusState` cleanly after the outro modal so the game returns to base play.

---

## 3. Layer 2 — PixiJS v8 Presentation (`game/src/presentation/`)

### `assets.ts` (Proactive Asset Pipeline)
- Raw assets in `resources/slot_game_assets/` were `1254×1254` (~9.7 MB total) with inconsistent names (`symbol_high3.png`, `Symbol high_4.png`, `symbol_low4.png`).
- Copies were normalized to lowercase (`high_ruby.png`..`low_j.png`, `symbol_overlay.png`) and downscaled to crisp `512×512` (~2.2 MB total, 77% smaller) in `game/public/assets/symbols/`, leaving `resources/` untouched.
- `loadGameTextures()` loads all 9 PNGs via PixiJS v8 `Assets.load()` and procedurally draws 2 matching gold-and-ruby emblems (`WILD` & `SCATTER`) onto offscreen `<canvas>` elements converted via `Texture.from(canvas)`.

### `SlotStage.ts`
- Uses PixiJS v8 async `await app.init({ resizeTo: mountEl, antialias: true, resolution: devicePixelRatio, autoDensity: true })`.
- Renders into a fixed virtual coordinate space (`1280×720`) scaled uniformly (`Math.min(w / 1280, h / 720)`) and centered on resize—so desktop landscape and mobile portrait both work without stretching or clipping.
- Smoothly cross-fades `bgBase` (deep ruby) -> `bgBonus` (royal violet/gold) via GSAP when entering/leaving Free Spins.
- Spawns lightweight gold/ruby sparkle particles (`spawnWinSparkles`) that auto-destroy on animation completion (zero memory leak).

### `reels/ReelColumn.ts` & `reels/ReelGridView.ts`
- **Masking:** All 5 columns sit inside a `Container` clipped by a `Graphics` rounded-rect mask so symbols only appear inside the 5×3 cabinet.
- **Smooth Scrolling:** Each `ReelColumn` holds **4 sprites** (3 visible + 1 wrap-around buffer) updated every frame by PixiJS `app.ticker`. When a sprite passes the bottom edge, it wraps to the top and swaps its texture.
- **Motion Blur & Bounce Stop:** Applies a subtle vertical `BlurFilter` (`strengthY: 7`) during fast spin, clears it on landing, snaps to the exact `targetSymbols` from `SlotEngine`, and plays a tactile GSAP `back.out(2.2)` overshoot bounce.
- **Stagger & Anticipation:** Reels stop left-to-right with staggered delays. If 2 Scatters have already landed on earlier reels, remaining reels get a golden anticipation border and a brief suspense delay.
- **Quick Stop:** Clicking `STOP` or pressing `Space` mid-spin cancels pending timers and lands all spinning reels immediately.
- **Win Highlights:** Draws colored payline connectors (`Graphics`) and places pulsing `symbol_overlay.png` sprites over every unique winning/scatter cell.

### `ui/HudView.ts` & `ui/Overlays.ts`
- **HUD:** Balance, Bet (`-`/`+`), animated GSAP Win count-up, state-driven `SPIN`/`STOP`/`BONUS` button, `AUTO` toggle, `INFO` paytable button, `SFX ON`/`MUTED` toggle, automatic `REFILL +1000` when balance < bet, and a discreet `DEMO BONUS` button for instant evaluator testing.
- **Overlays:** `BonusHeaderBar` (live Free Spins remaining, current Multiplier, cumulative Bonus Win), `ModalBanner` (reused for Bonus Intro, Re-Trigger, Bonus Summary, and Big/Mega Win celebrations), and `PaytableModal`.

### `audio.ts`
- Zero-dependency procedural **Web Audio API** synthesizer generating button clicks, spin whooshes, pitched per-reel stop thuds, win arpeggios, and bonus fanfares—with safe lazy `AudioContext` creation on first user interaction and a Mute toggle.

---

## 4. Layer 3 — Controller & Tests

- **`src/controller/GameController.ts`:** Connects `HudView` inputs -> `GameStateMachine` -> `SlotEngine` -> `PresentationAdapter`. Handles base spins, quick-stop, auto-spin, full Free Spins recursion, re-triggers, and clean return to `IDLE`.
- **`tests/core/` (8 unit tests):** Verifies paylines, Wild substitution, Scatter triggers, FSM transition guards, balance deduction/insufficient funds, deterministic seeded RNG, and full Free Spins progressive multiplier lifecycle.
- **`tests/controller/gameFlow.test.ts` (2 integration tests):** Runs `GameController` against a mock `PresentationAdapter` to verify complete base spin and full `BONUS_INTRO -> BONUS_ACTIVE -> BONUS_OUTRO -> IDLE` flows automatically.
