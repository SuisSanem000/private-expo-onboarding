# `BitmapText` & `cacheAsTexture`

Choosing the right PixiJS v8 text engine for fast-changing numbers and caching complex static UI panels cleanly. Back to [`README.md`](../README.md).

## Table of Contents

- [1. `Text` vs. `BitmapText` vs. `HTMLText`](#1-text-vs-bitmaptext-vs-htmltext)
- [2. Using `BitmapText` for Fast Counters](#2-using-bitmaptext-for-fast-counters)
- [3. Using `cacheAsTexture(true)` for Static UI](#3-using-cacheastexturetrue-for-static-ui)
- [Glossary](#glossary)

---

## 1. `Text` vs. `BitmapText` vs. `HTMLText`

Picking the wrong text class is a classic PixiJS performance bug—especially during slot win roll-ups:

| Text Class | How It Renders | Best For | Performance Warning |
| :--- | :--- | :--- | :--- |
| **`Text`** | Draws onto an offscreen 2D `<canvas>` and uploads a new GPU texture whenever `.text` changes. | Static labels (`SPIN`, `BET`, paytable headers) set once. | **Never** mutate 50+ `Text` objects every frame (causes heavy CPU canvas redraws + GPU texture uploads). |
| **`BitmapText`** | Draws each character as a pre-baked quad from a font texture atlas. | **Fast-changing numbers:** win roll-up counters, multipliers, timers, scores, FPS HUDs. | Minimal cost per frame and batches cleanly like sprites! |
| **`HTMLText`** | Renders styled HTML/CSS inside an SVG/canvas texture. | Rich multi-color rules text, bold/italic paragraphs in Help modals. | Slowest to update; use strictly for static/rarely changing modals. |

---

## 2. Using `BitmapText` for Fast Counters

In PixiJS v8, you can either load a pre-baked `.fnt` / `.xml` bitmap font (e.g., via `msdf-bmfont` or BMFont) **or** let v8 auto-generate a `BitmapFont` dynamically on startup:

```ts
import { BitmapFont, BitmapText } from 'pixi.js';

// Pre-bake glyphs once at boot
BitmapFont.install({
  name: 'HudDigits',
  style: {
    fontFamily: 'Inter, sans-serif',
    fontSize: 36,
    fontWeight: 'bold',
    fill: '#facc15',
  },
  chars: [['0', '9'], ['.', '.'], [',', ','], ['$', '$'], ['x', 'x']],
});

// Updating .text every frame costs zero canvas texture re-uploads!
const winCounter = new BitmapText({
  text: '0',
  style: { fontFamily: 'HudDigits', fontSize: 36 },
});
```

---

## 3. Using `cacheAsTexture(true)` for Static UI

In PixiJS v8, **`container.cacheAsTexture(true)`** replaces deprecated `container.cacheAsBitmap = true`:
- **How it works:** Renders the container and all its children once into an internal offscreen texture, then draws the entire subtree as **1 sprite (1 draw call)** on future frames.
- **Great candidates:** Decorative slot cabinet frames built from 30 vector graphics, complex static paytable headers, or multi-layered static backgrounds.
- **When NOT to use it:** Never set `cacheAsTexture(true)` on a container whose children animate or change every frame—re-caching every tick is *slower* than drawing normally! If a cached panel changes occasionally (e.g., player changes bet in a modal), call `container.updateCacheTexture()` only when values change.

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **`BitmapText`** | PixiJS text object that renders characters from a pre-baked glyph texture atlas for near-zero per-frame update cost. |
| **`cacheAsTexture(true)`** | PixiJS v8 method that flattens a static `Container` subtree into one reusable GPU texture. |
| **Texture Upload** | Copying pixel data from CPU RAM to GPU VRAM; expensive if done every frame for changing `Text`. |
