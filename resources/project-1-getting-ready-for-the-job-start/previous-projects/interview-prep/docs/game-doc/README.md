# Game Technical Documentation (`docs/game-doc/`)

Complete technical reference and interview-prep guide for **Royal Jewel Vault** (PixiJS v8 + TypeScript + Vite slot game).

## Documents

1. **[`game-flow.md`](./game-flow.md)** — **Quick 2-minute game flow walkthrough** to check the live game before sending.
2. **[`architecture-and-code-walkthrough.md`](./architecture-and-code-walkthrough.md)** — File-by-file breakdown of the pure game engine (`src/core/`), PixiJS v8 rendering (`src/presentation/`), controller mediation (`src/controller/`), math/payline logic, animations, audio, and asset optimization.
3. **[`interview-qa-prep.md`](./interview-qa-prep.md)** — Likely technical interview questions from EXCO's Head of Engineering (Serhii Somin) with crisp, senior-level answers.
4. **[`github-actions-ci-cd.md`](./github-actions-ci-cd.md)** — How GitHub Actions & GitHub Pages work for both your `/dev/` preview and the public EXCO demo.

---

## 60-Second Presentation Pitch (How to Open Your Demo)

> *"I built **Royal Jewel Vault** as a client-side 5×3, 20-payline PixiJS v8 slot game in strict TypeScript and Vite. My top priority was clean studio-grade separation: `src/core/` holds 100% of the math, paylines, RNG, bonus rules, and guarded state machine with **zero PixiJS or DOM imports**, fully covered by Vitest unit tests. `src/presentation/` handles the responsive `1280×720` PixiJS stage, masked reel strips with staggered bounce-stops, quick-stop, 2-Scatter anticipation, pulsing `symbol_overlay` win frames, particles, and Web Audio SFX. `GameController` mediates between them via a `PresentationAdapter` interface—so swapping the local `SlotEngine` for EXCO's live game server API requires touching only one boundary. I also normalized and optimized copies of the 9 provided PNGs and added a discreet `DEMO BONUS` button so you can test the Royal Free Spins progressive multiplier bonus immediately."*
