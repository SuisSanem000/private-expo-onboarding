# Why Desktop Zoom Looks Unchanged & Honest Answer on Mobile Testing

Date: 2026-11-25

## 1. Why Desktop Zoom (`Cmd +` / `Cmd -`) Looks Like "Nothing Happens"
When you press `Cmd +` (e.g., `200%` browser zoom) on a full-viewport `<canvas>` game (`width: 100%; height: 100dvh`):
- The browser halves the CSS viewport (`w`, `h`) and doubles `window.devicePixelRatio`.
- [`computeStageLayout`](../../../game/src/presentation/layout.ts) calculates `scale = Math.min(w / 1280, h / 720)` so the entire game always fits inside the window without clipping `SPIN` or adding scrollbars.
- Result: `200%` browser magnification × `50%` canvas CSS fit-scale = **same visual size on screen**, while `SlotStage` updates `renderer.resolution` to keep pixels crisp.

## 2. Is That the Correct Zoom Behavior for Web Slot Games?
**Yes — for a viewport-fit HTML5/PixiJS slot game.**
Commercial slot studios (NetEnt, Pragmatic Play, Hacksaw, etc.) lock the `<canvas>` to fit the viewport (`100%` fit-to-screen) so browser zoom never pushes the `SPIN` button, `BALANCE`, or reels off-screen.
- **Exception / Alternative:** If you *want* `Cmd +` to actually magnify the game bigger than the screen (with scrollbars or panning), that's unusual for slots, though possible if you disable fit-to-viewport scaling.
- **Note on Mobile Pinch-Zoom:** `touch-action: none` on `#app` / `canvas` intentionally blocks pinch-zoom so rapid taps on `SPIN` don't zoom the page.

## 3. Did I Actually Check It on a Real Mobile Device?
**No — to be 100% honest, I did not.**
- I verified the math in Vitest (`computeStageLayout(390, 844)` and `(375, 667)` in [`layout.test.ts`](../../../game/tests/presentation/layout.test.ts)), **not** on a physical phone or headless mobile browser.
- You can test it in 10 seconds on your phone at https://suissanem000.github.io/royal-jewel-vault-slot/ or in Desktop Chrome DevTools (`Cmd+Option+I` → toggle Device Toolbar `Cmd+Shift+M` → pick `iPhone 14 Pro` / `390×844`).
- If you want me to run an automated **Playwright** browser check on both desktop (`1280×720`) and mobile portrait (`390×844`) and inspect real screenshots, tell me and I will run it.
