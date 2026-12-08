# Plain-English Tech & Process Guide

> **Optional Read:** Short, jargon-free explanation of every tool and game concept in [`PLAN.md`](./PLAN.md).

- **Vite:** Fast dev server and bundler (`npm run dev` to run locally, `npm run build` for production). EXCO mentioned it in your screening interview.
- **TypeScript (`strict`):** JavaScript with type checking to catch bugs before running.
- **npm:** Standard Node package manager (`npm install`, `npm run dev`) so Serhii can run it anywhere.
- **PixiJS (v8):** Fast 2D WebGL graphics engine (required by EXCO). Key parts: **Sprite** (an image), **Container** (a group of images like one reel), **Mask** (clips spinning symbols to the 5×3 window), **Ticker** (60fps animation loop).
- **GSAP:** Animation library paired with PixiJS for smooth reel bounce-stops, glowing frames, win count-ups, and instant quick-stop.
- **Web Audio API:** Built-in browser sound synthesizer for crisp spin/stop/win/bonus SFX without external `.mp3` files.
- **Logic vs. Presentation Separation:** Pure rules/math (`src/core/`, no PixiJS) kept separate from visuals (`src/presentation/`, PixiJS). Required by EXCO.
- **RNG & Seeded PRNG:** Random number generator for reel stops; seeded mode lets automated tests reproduce exact spins.
- **Paylines & Reel Strips:** Ordered symbol lists per reel (`reelStrips`) and 20 left-to-right patterns (`paylines`) where 3+ matching symbols pay.
- **WILD & SCATTER:** `WILD` substitutes for regular symbols; 3+ `SCATTER` symbols trigger the Free Spins bonus game.
- **FSM (Finite State Machine):** Traffic-light state controller (`IDLE -> SPINNING -> EVALUATING -> WIN -> BONUS -> IDLE`) preventing double-clicks or mid-spin bet changes.
- **Vitest:** Fast unit test runner verifying `src/core/` math, paylines, and state rules.
- **Clean Delivery Repo:** This prep repo stays **private** (protects `resources/`). At the end, we push only `game/` to a clean repo for EXCO.
