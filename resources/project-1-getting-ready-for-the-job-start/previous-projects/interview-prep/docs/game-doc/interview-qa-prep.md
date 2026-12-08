# Technical Interview Q&A Prep (EXCO Game Studio)

Likely questions from **Serhii Somin (Head of Engineering)** and **Jeremie** during your review, with concise, senior-level answers grounded directly in this codebase.

---

### 1. "How did you separate game logic from rendering, and how would you connect this to our real game server?"
- **Answer:** Everything under `game/src/core/` (`SlotEngine`, `evaluateGrid`, `GameStateMachine`, `config`, `rng`) is pure TypeScript with **zero PixiJS or DOM imports**. `GameController` communicates with rendering strictly through the `PresentationAdapter` interface.
- **Server integration:** To connect to EXCO's backend math server, I would replace the synchronous `this.engine.spin()` call in `GameController` with an `async` API client returning the exact same `SpinResult` contract (grid, lineWins, scatterWin, balanceAfter, bonusState). None of the PixiJS reels, win overlays, or animations would need to change.

---

### 2. "How do you handle game state transitions and prevent edge-case bugs like double-clicking Spin or changing bet mid-spin?"
- **Answer:** I implemented an explicit guarded Finite State Machine (`GameStateMachine`) with an `ALLOWED_TRANSITIONS` table (`BOOT -> IDLE -> SPINNING -> EVALUATING -> WIN_PRESENTATION -> BONUS_INTRO -> BONUS_ACTIVE -> BONUS_OUTRO -> IDLE`).
- Bet changes (`handleBetUp`/`handleBetDown`) are ignored unless `state === 'IDLE'` and `!bonus.active`. Clicking Spin while `SPINNING` triggers **Quick Stop** instead of starting a second spin. Any illegal transition throws loudly in development/tests.

---

### 3. "How do the reel animations work in PixiJS, and why did you pair PixiJS with GSAP?"
- **Answer:** Each `ReelColumn` uses a 4-sprite recycling strip (3 visible rows + 1 wrap-around buffer) inside a masked `Container`, scrolled per frame by PixiJS's `Ticker` with a vertical `BlurFilter` while spinning fast.
- I paired PixiJS with **GSAP** for declarative timelines—specifically the tactile `back.out(2.2)` landing bounce, pulsing `symbol_overlay.png` win frames, smooth background mood cross-fades, and rolling win counter—because GSAP makes cancellation/interruption (`gsap.killTweensOf`) clean and reliable when a player quick-stops or spins rapidly.

---

### 4. "What did you notice about the provided assets, and how did you handle them?"
- **Answer:** All 9 provided PNGs were `1254×1254` RGBA (~9.7 MB total) with slight naming inconsistencies (`symbol_high3.png`, `Symbol high_4.png`, `symbol_low4.png`). I copied them into the game project with normalized lowercase names and downscaled copies to `512×512` (~2.2 MB total, ~77% smaller) for fast load times and lower GPU texture memory, while staying sharp on retina displays. I also matched the gold-and-ruby art direction for the custom `WILD` and `SCATTER` emblems and used `symbol_overlay.png` as the pulsing win frame.

---

### 5. "How would you evolve this into a shared game client for releasing new slot titles monthly?"
- **Answer:** The structure is already halfway there:
  1. Extract `SlotStage`, `ReelColumn`, `ReelGridView`, `GameStateMachine`, `SoundManager`, and `GameController` into a shared core client package.
  2. Drive each new game via a declarative manifest/config (grid size `5×3` or `6×4`, paylines vs. ways/cluster evaluator strategy, asset spritesheet paths, theme colors, and pluggable bonus scene modules).
  3. Add a remote `GameTransport` interface (REST/WebSocket) for operator/RGS integration, localization strings, and currency formatting.

---

### 6. "How would you optimize this further for production mobile & low-end devices?"
- **Answer:**
  1. Pack all symbol PNGs and UI chrome into a single **Texture Atlas / Spritesheet** (e.g., TexturePacker + WebP/PNG fallback) to minimize HTTP requests and WebGL draw-call batch breaks.
  2. Replace `BlurFilter` (which triggers extra render-target passes on mobile GPUs) with pre-baked motion-blurred symbol textures inside the atlas.
  3. Use object pooling for win particles and Spine/Lottie animations for hero symbol wins.
  4. Support dedicated portrait and landscape layout presets (not just uniform letterbox scaling) so mobile players get larger touch targets.

---

### 7. "Why did you add a `DEMO BONUS` button?"
- **Answer:** In a real slot with balanced math, triggering 3 Scatters naturally can take 20–50 spins. Adding a discreet `DEMO BONUS` shortcut lets reviewers inspect the full Royal Free Spins bonus flow—intro, mood shift, progressive multiplier (`1x -> 2x -> 3x -> 5x`), summary, and clean return to base game—immediately on demand, while keeping normal RNG spins completely honest.
