# Game Audio & Mobile Browser Hardening

Making Web Audio, WebGL contexts, mobile viewports, and operator `<iframe>` containers rock-solid in production. Back to [`README.md`](../README.md).

## Table of Contents

- [1. Browser & iOS Game Audio Rules](#1-browser--ios-game-audio-rules)
- [2. WebGL Context Loss & Recovery](#2-webgl-context-loss--recovery)
- [3. Tab Visibility, Timers & Battery Safety](#3-tab-visibility-timers--battery-safety)
- [4. Mobile Viewport, Notches & Sandboxed Storage](#4-mobile-viewport-notches--sandboxed-storage)
- [Glossary](#glossary)

---

## 1. Browser & iOS Game Audio Rules

Audio bugs are among the top QA failures on iOS Safari and Android Chrome:
- **First-Gesture Unlock:** Browsers block sound until a user click/tap (`pointerdown` / `keydown`). Create or `resume()` your `AudioContext` inside the first user gesture—never on page load.
- **Audio Sprites (for Recorded SFX):** Bundle short clicks, reel thuds, and win stingers into a single audio sprite file (e.g., via `@pixi/sound` or `Howler.js`) to avoid 20 separate HTTP requests and decoding delays.
- **Separate Music vs. SFX Channels:** Keep background music loop and SFX volume independently mutable, and remember mute preference safely.
- **Mute / Suspend on Background:** When the player switches apps or locks their phone (`visibilitychange`), suspend audio immediately so slot music never keeps playing in their pocket.

---

## 2. WebGL Context Loss & Recovery

Mobile OSes and low-memory tabs occasionally reclaim GPU memory, firing `webglcontextlost` on `<canvas>`:
1. Listen to `app.canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); ... })`—calling `preventDefault()` tells the browser you support restoration!
2. Pause `app.ticker` and show a clean DOM *"Restoring graphics..."* overlay.
3. On `webglcontextrestored`, reload/re-upload dynamic textures if needed, hide the overlay, and resume rendering cleanly.

---

## 3. Tab Visibility, Timers & Battery Safety

If a player minimizes a browser mid-bonus, naive `setTimeout` timers fire in the background while `requestAnimationFrame` pauses, desynchronizing reels and banners:
- **Use a `PausableTimerManager`:** Freeze all reel stagger, anticipation, win delay, and autoplay countdowns on `document.hidden` (`visibilitychange` / `pagehide`), and resume remaining time when the player returns.
- **Pause Tickers & GSAP:** Call `app.ticker.stop()` and `gsap.globalTimeline.pause()` while hidden to stop battery drain and avoid giant `deltaMS` jumps on return.

---

## 4. Mobile Viewport, Notches & Sandboxed Storage

- **Dynamic Viewport (`100dvh`):** Use `height: 100dvh` (with `100%` fallback) so iOS/Android collapsing URL bars never clip the bottom `SPIN` button.
- **Notches & Safe Areas:** Set `<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">` and respect `env(safe-area-inset-top/bottom/left/right)` when positioning HUD edges.
- **Touch Ergonomics:** Apply `overscroll-behavior: none`, `touch-action: manipulation`, and `-webkit-tap-highlight-color: transparent` so rapid tapping never scrolls or flashes the page.
- **Sandboxed `<iframe>` & Private Mode Storage:** Some casino operator iframes block third-party `localStorage` or throw `SecurityError` in Safari Private Mode. Wrap every `localStorage.getItem` / `setItem` in `try/catch` with an in-memory fallback—never let storage crash the game!

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **Audio Sprite** | One combined audio file containing multiple short sound effects indexed by start time and duration. |
| **`webglcontextlost`** | Browser event fired when the OS or GPU driver resets the WebGL graphics context to free memory. |
| **`100dvh`** | Dynamic viewport height CSS unit that adjusts automatically as mobile browser address bars show or hide. |
