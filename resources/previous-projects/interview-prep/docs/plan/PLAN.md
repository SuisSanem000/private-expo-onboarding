# Technical Task Plan — Royal Jewel Vault (PixiJS Slot Game)

> **Target Delivery:** Tomorrow (**2026-11-24**)  
> **Contacts:** Jeremie (CFO/Admin) & Serhii Somin (Head of Engineering)  
> **Key Hiring Signal:** *"Take ownership of a game, be proactive with assets and understanding game logic."*

---

## 1. What We Are Building (Brief Summary)

A client-side playable **5×3 video slot game** in **PixiJS v8 + TypeScript + Vite** (no backend; outcomes simulated locally) with:
- **Base Game:** 5 reels × 3 rows, 20 fixed paylines, Spin / Quick-Stop button, Balance / Bet / Win display, smooth reel animations, winning line highlights, and clean game state management.
- **Bonus Game:** **Royal Free Spins with Progressive Multiplier** — triggered by 3+ Scatter symbols (`8 / 10 / 12 Free Spins`), distinct crimson-gold bonus mode, escalating win multiplier (`1× -> 2× -> 3× -> 5×`), bonus summary modal, and clean return to the base game.
- **Strict Separation:** Pure game logic & math (`game/src/core/`, zero PixiJS imports, tested with Vitest) kept completely separate from rendering & animations (`game/src/presentation/`).

---

## 2. Assets Plan (`resources/slot_game_assets/` Stays Untouched)

All 9 provided `1254×1254` PNGs will be **copied** into `game/public/assets/symbols/`, normalized to clean lowercase names, and downscaled to `512×512` for fast loading:
- **4 High Symbols:** Ruby, Sapphire, Emerald, Amethyst
- **4 Low Symbols:** `A`, `K`, `Q`, `J`
- **Win Frame Overlay:** `symbol_overlay.png` (pulsing gold-and-ruby frame over winning & bonus cells)
- **2 Custom Cohesive Special Symbols:** `WILD` (Golden Crown, substitutes for regular symbols) and `SCATTER` (Royal Vault, triggers Free Spins), rendered in matching gold-and-ruby style.

---

## 3. Architecture & Features

```text
game/
├── public/assets/symbols/     # Normalized & optimized copies of the 9 PNGs
├── src/
│   ├── core/                  # PURE TypeScript (NO PixiJS) — 100% unit-tested
│   │   ├── config/            # Symbols, paytable, 20 paylines, reel strips
│   │   ├── engine/            # SlotEngine, WinEvaluator, RNG (with seeded test mode)
│   │   └── state/             # Guarded FSM (IDLE -> SPINNING -> EVALUATING -> WIN -> BONUS -> IDLE)
│   ├── presentation/          # PixiJS v8 + GSAP + Web Audio
│   │   ├── App.ts             # Responsive desktop & mobile stage
│   │   ├── reels/             # Masked 5×3 reels, staggered spin, bounce stop, quick-stop
│   │   ├── scenes/            # BaseGameScene + BonusScene (Free Spins)
│   │   ├── ui/                # HUD (Balance, Bet -/+, Win, Spin, Auto/Turbo, Mute, Paytable, QA Force Bonus)
│   │   └── audio/             # Procedural Web Audio SFX (no external MP3s needed)
│   └── controller/            # Connects HUD -> FSM -> SlotEngine -> Animations
└── tests/core/                # Vitest unit tests for math, paylines, bonus & state machine
```

**Evaluator Polish Included:**
- Discreet **"Demo: Force Bonus"** button in the UI so Serhii can test the Bonus Game immediately without spinning 30 times.
- Keyboard `Space` to Spin / Quick-Stop, Paytable modal, Auto-Spin, Turbo mode, and Mute toggle.
- Clean `README.md` inside `game/` with architecture notes and `npm install && npm run dev` instructions.

---

## 4. Fast Build Plan (Ready for Tomorrow, 2026-11-24)

1. **Step 1 — Scaffold & Core Engine:** Set up `game/` (Vite + TS + PixiJS v8 + GSAP + Vitest), copy/optimize assets, implement `src/core/` + passing unit tests.
2. **Step 2 — PixiJS Reels & Base Game:** Responsive stage, loading bar, smooth 5×3 masked reel spin/bounce/quick-stop, HUD, `symbol_overlay` win frames, paylines, and Paytable modal.
3. **Step 3 — Bonus Game & Polish:** Scatter anticipation, Royal Free Spins mode with progressive multiplier, summary modal + clean return to base game, particles, Big Win banner, Web Audio SFX, mobile/desktop QA.
4. **Step 4 — Delivery Repo:** Verify fresh `npm install && npm test && npm run build`, write `game/README.md`, and push `game/` to a clean standalone GitHub repo for EXCO (no `resources/`).
