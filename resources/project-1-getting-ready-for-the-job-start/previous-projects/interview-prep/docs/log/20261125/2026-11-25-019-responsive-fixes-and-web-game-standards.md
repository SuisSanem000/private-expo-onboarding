# Responsive Audit, Fixes & Production Web-Game Standards Checklist

Date: 2026-11-25

---

## Part 1: Full Responsiveness, Mobile, Zoom & Cross-Browser Fixes Shipped

After auditing `game/index.html`, `SlotStage.ts`, `HudView.ts`, `Overlays.ts`, `assets.ts`, `audio.ts`, and `main.ts`, we implemented the following fixes:

| Area | Issue Found | Fix Implemented | Files Changed |
| :--- | :--- | :--- | :--- |
| **Mobile Portrait Scale** | Fixed `1280×720` box shrank to ~30% width on a `390×844` phone, leaving ~74% blank vertical space and ~13px buttons. | Dual-orientation virtual stage (`1280×720` landscape, `820×1060` portrait for `h > w * 1.05`) + pure tested layout module. | [`game/src/presentation/layout.ts`](../../../game/src/presentation/layout.ts), [`game/src/presentation/SlotStage.ts`](../../../game/src/presentation/SlotStage.ts), [`game/src/main.ts`](../../../game/src/main.ts) |
| **Portrait HUD & Modals** | Single wide `1180×96` HUD bar & `840×520` Paytable didn't adapt to narrow portrait ergonomics. | Reflowable `HudView.setLayout(isPortrait)` (`780×352` thumb-ergonomic portrait card with `360×96` `SPIN` & `56×56` bet buttons) + viewport-scaled `PaytableModal` / `ModalBanner`. | [`game/src/presentation/ui/HudView.ts`](../../../game/src/presentation/ui/HudView.ts), [`game/src/presentation/ui/Overlays.ts`](../../../game/src/presentation/ui/Overlays.ts) |
| **iOS/Android Address Bars & Notches** | `height: 100%` could clip behind dynamic URL bars; no `safe-area-inset-*`; `maximum-scale=1.0, user-scalable=no` blocked accessibility zoom. | `height: 100dvh` (`100%` fallback), `viewport-fit=cover`, `env(safe-area-inset-*)` padding on `body`, `overscroll-behavior: none`, `touch-action`, `-webkit-tap-highlight-color: transparent`. | [`game/index.html`](../../../game/index.html) |
| **Browser Zoom & HiDPI DPR** | `devicePixelRatio` was read only once at boot and unclamped (`3x`/`4x` mobile screens multiply WebGL pixel work ×9–16). | `clampDevicePixelRatio` caps DPR to `[1, 2]` and updates `renderer.resolution` live on `window.resize`, `visualViewport.resize`, and `screen.orientation` changes. | [`game/src/presentation/SlotStage.ts`](../../../game/src/presentation/SlotStage.ts), [`game/tests/presentation/layout.test.ts`](../../../game/tests/presentation/layout.test.ts) |
| **Cross-Browser Canvas & Web Audio** | `ctx.roundRect` absent on older embedded WebViews; iOS Safari puts `AudioContext` in `'interrupted'` after lock/tab switch. | Added `arcTo` fallback in `drawRoundedRect`; added `'interrupted'` resume + one-time `pointerdown`/`touchstart`/`keydown` audio unlock listeners. | [`game/src/presentation/assets.ts`](../../../game/src/presentation/assets.ts), [`game/src/presentation/audio.ts`](../../../game/src/presentation/audio.ts) |
| **Public Documentation** | CTO/reviewer visibility on engineering initiative. | Added **Responsiveness, Mobile & Cross-Browser Engineering** section to `game/README.md` and updated test count (`18/18`). | [`game/README.md`](../../../game/README.md) |

### Verification Run
- `vitest run`: **5/5 files, 18/18 tests passing** (including 5 new responsive layout & DPR tests).
- `tsc --noEmit && vite build`: clean strict TypeScript check and production bundle.
- `grep -rn "pixi" src/core/`: 0 matches (core remains 100% engine/DOM-free).

---

## Part 2: Remaining Production Web-Game & iGaming Standards (Pick-Your-Next Menu)

These are **high-signal studio standards** not yet implemented in the repo that a CTO / Head of Engineering in iGaming recognizes immediately. Pick any subset below if you want to take extra initiative before or after submitting:

### Tier 1 — High CTO Signal, Low Effort (Quick Wins)

1. **Page Visibility & Tab Focus Pause (`document.visibilitychange` / `blur`)**
   - **What it is:** Automatically pauses PixiJS's `Ticker`, suspends Web Audio (`ctx.suspend()`), and pauses/guards GSAP timelines when the player switches browser tabs, minimizes the app, or locks their phone — then resumes cleanly on return.
   - **Why iGaming studios care:** Prevents runaway `deltaMS` spikes, battery drain on mobile browsers, and audio continuing to play in backgrounded tabs.

2. **WebGL Context Loss & Restoration Handling (`webglcontextlost` / `webglcontextrestored`)**
   - **What it is:** Attaching listeners to `app.canvas` to call `event.preventDefault()`, show a clean "Restoring graphics..." overlay if iOS/Android evicts the WebGL context due to background memory pressure, and recover gracefully when restored.
   - **Why iGaming studios care:** Mobile Safari and Chrome aggressively reclaim WebGL contexts when switching apps; handling this cleanly is a classic senior graphics engineer detail.

3. **Client Preference & Session Persistence (`localStorage`)**
   - **What it is:** Safely persisting user preferences (`muted`, `turbo`, last selected `bet`) and optionally demo session state with `try/catch` guards (for Safari Private Browsing / iframe sandboxed storage restrictions).
   - **Why it matters:** Players expect mute/turbo preferences to stick across reloads, and handling storage-restricted third-party casino iframes (`SecurityError`) shows real production awareness.

4. **Accessibility & Keyboard Power Controls (`prefers-reduced-motion` + Keybindings)**
   - **What it is:** Reading `window.matchMedia('(prefers-reduced-motion: reduce)')` to optionally dial down win sparkles / screen motion, plus ergonomic shortcuts (`M` mute, `T` turbo, `I` paytable, `ArrowUp`/`ArrowDown` bet steps, `Enter`/`Space` spin).

### Tier 2 — Studio Pipeline & Performance Standards (Medium Effort)

5. **Spritesheet / Texture Atlas Packing + WebP Compression (`normalize-assets.mjs` v2)**
   - **What it is:** Extending `scripts/normalize-assets.mjs` to pack all symbol PNGs into a single TexturePacker-compatible JSON spritesheet + `.webp` atlas so PixiJS batches all reel symbols into **1 GPU texture bind and 1 HTTP request**.
   - **Why EXCO cares directly:** Serhii specifically mentioned wanting an automated designer asset pipeline — upgrading this or adding manifest schema validation directly proves capability.

6. **HTML Loading Progress Bar & Custom Font Preloading (`document.fonts.ready`)**
   - **What it is:** Real percentage loading progress callback via `Assets.load(urls, (progress) => ...)` and waiting on WebFont load completion before first `Text` texture rasterization so titles never flash fallback fonts.

7. **Fullscreen Toggle (`requestFullscreen`) & Orientation UX Hint**
   - **What it is:** Fullscreen button on Android/Desktop (gracefully hidden where unsupported like iPhone Safari via feature detection `document.fullscreenEnabled`).

### Tier 3 — Regulated iGaming / RGS Operator Standards (Architected to Plug In Easily)

8. **Currency & Locale Formatting (`Intl.NumberFormat`) + URL Launch Params (`?currency=EUR&locale=de-DE`)**
   - **What it is:** Replacing raw `.toFixed(2)` formatting with `Intl.NumberFormat` configured by casino operator launch parameters, keeping internal math in integer cents/minor units to eliminate IEEE-754 floating-point drift.

9. **Jurisdictional / Compliance Toggles (e.g., UKGC Mode)**
   - **What it is:** Configurable compliance flags (minimum spin duration floor e.g. 2.5s, optional Reality Check elapsed-session reminder modal every N minutes, disabling Turbo/Autoplay per jurisdiction config).

10. **RGS Network Transport Adapter & Disconnect Recovery Modal**
    - **What it is:** Implementing an HTTP/WebSocket `GameBackend` client alongside the local `SlotEngine` demonstrating timeout retry, idempotent transaction IDs, and mid-spin reconnect recovery UI.
