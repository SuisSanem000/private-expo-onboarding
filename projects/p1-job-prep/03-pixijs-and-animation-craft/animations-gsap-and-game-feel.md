# Animations, GSAP & Game Feel

How to build tactile slot reels, layered win celebrations, and crisp motion with **PixiJS v8**, **GSAP**, and **Spine**. Back to [`README.md`](../README.md).

## Table of Contents

- [1. Reel Spin Motion Design](#1-reel-spin-motion-design)
- [2. Anticipation & Win Celebration Tiers](#2-anticipation--win-celebration-tiers)
- [3. GSAP Timelines & Clean Interruption](#3-gsap-timelines--clean-interruption)
- [4. Spine Skeletal Animations & Reduced Motion](#4-spine-skeletal-animations--reduced-motion)
- [Glossary](#glossary)

---

## 1. Reel Spin Motion Design

Players judge a slot game in the first 3 seconds by how the reels accelerate, spin, and land:

- **Sprite Recycling Strip:** Instead of creating 30 sprites per reel, keep `rows + 1` (or `rows + 2`) visible sprites inside a single masked `Container`. Wrap the bottom sprite back to the top as it crosses the boundary and swap its `texture` from the virtual reel strip.
- **Acceleration → Cruise → Bounce Stop:**
  1. Optional slight upward *anticipation tug* (`~60ms`) before dropping downward.
  2. Fast linear scroll driven by `app.ticker` (`deltaMS` normalized so `60 Hz` and `120 Hz` ProMotion screens spin at the exact same physical speed!).
  3. Snap to the server's final `targetSymbols` and finish with a short overshoot bounce (`GSAP` `back.out(1.8–2.2)`).
- **Motion Blur Without Mobile Lag:** Avoid keeping a live `BlurFilter` active on mobile GPUs—either detach `BlurFilter` immediately on reel stop (`filters = []`) or swap in **pre-baked vertically blurred symbol textures** during cruise speed for zero shader overhead.

---

## 2. Anticipation & Win Celebration Tiers

- **Staggered Reel Stops:** Land reels left-to-right (`~120–180ms` stagger; shorter in `TURBO`).
- **Scatter / Bonus Anticipation:** When `2` Scatters land on reels 1–3, extend spin time on the remaining reels (`+600–900ms`), activate a glowing anticipation frame, and pitch up a suspense sound loop.
- **Layered Win Presentation:**
  1. **Payline & Frame Highlight:** Pulse winning cells (`symbol_overlay` or Spine win loop) and dim non-winning symbols slightly (`alpha: 0.45`) so the eye reads the win immediately.
  2. **Win Roll-Up:** Tween the win counter smoothly using `BitmapText` (rounding intermediate frames to clean integer/currency formatting).
  3. **Win Tiers:** Scale celebrations cleanly by win-to-bet ratio:
     - `< 5×`: Inline payline pulse + quick count-up.
     - `5× – 15×`: Highlighted **Nice Win** banner.
     - `15× – 50×`: **Big Win** modal + particle fountain.
     - `50×+`: **Mega / Super Win** celebration with coins and fanfare.

---

## 3. GSAP Timelines & Clean Interruption

Slot players frequently click **Spin / Space** to skip a slow win roll-up or quick-stop reels:
- **Tag or track tweens per component:** Keep references to active `gsap.core.Tween` / `Timeline` objects or use `gsap.killTweensOf(target)` during `forceStop()`.
- **Skip-to-end vs. hard cancel:** For win roll-ups, clicking mid-count should jump `winCounter` straight to the final `totalWin` value (`timeline.progress(1)`) rather than freezing halfway!
- **Freeze on tab switch:** Pause `gsap.globalTimeline.pause()` alongside `app.ticker.stop()` on `visibilitychange` so animations never jump to the end while the tab is hidden.

---

## 4. Spine Skeletal Animations & Reduced Motion

- **Why studios use Spine (`@esotericsoftware/spine-pixi-v8`):** Frame-by-frame PNG sequences for 10+ high-res symbols explode GPU memory. Spine exports lightweight skeleton JSON + one packed atlas and lets you play `idle`, `win`, and `anticipation` tracks smoothly at any frame rate.
- **Asset Hygiene with Spine:** Always share atlas pages where possible, call `.state.clearTracks()` and `.destroy()` when tearing down bonus scenes, and verify `mix` transitions between `idle` and `win` clips.
- **`prefers-reduced-motion`:** Respect OS accessibility settings (`window.matchMedia('(prefers-reduced-motion: reduce)')`) by disabling intense camera shakes, heavy blur, and rapid flashes while keeping spin clarity intact.

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **Delta Normalization (`deltaMS`)** | Scaling movement by elapsed frame time so a `120 Hz` monitor and a `60 Hz` phone spin reels at the same speed. |
| **Win Roll-Up** | Animated count-up from `0` to the round's total win so big payouts feel rewarding and readable. |
| **Skeletal Animation** | Animating bones and meshes (via Spine) instead of storing dozens of full-size PNG frames per animation. |
