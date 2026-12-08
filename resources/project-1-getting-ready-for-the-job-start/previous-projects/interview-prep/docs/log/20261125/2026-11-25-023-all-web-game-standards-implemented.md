# All 10 Production Web-Game & iGaming Standards Implemented

Date: 2026-11-25

## Implemented Items (From `2026-11-25-019` Part 2)

| # | Standard | Implementation | Files |
| :--- | :--- | :--- | :--- |
| 1 | **Page Visibility & Focus Pause** | `document.visibilitychange` + `window.blur`/`focus` pause PixiJS `Ticker`, `gsap.globalTimeline`, and suspend/resume `AudioContext`. | `SlotStage.ts`, `audio.ts`, `main.ts` |
| 2 | **WebGL Context Loss Recovery** | `webglcontextlost` prevents default, pauses ticker, and renders a DOM `"Restoring graphics context..."` overlay; `webglcontextrestored` hides it and resumes rendering. | `SlotStage.ts` |
| 3 | **Safe `localStorage` Persistence** | Persists `muted`, `turbo`, and `bet` inside `try/catch` guards for Safari Private Mode and sandboxed iframes. | `storage.ts`, `main.ts` |
| 4 | **Accessibility & Keyboard Controls** | `prefers-reduced-motion` disables `BlurFilter`, landing bounce, and sparkles; added `Space`/`Enter`, `Escape`, `M`, `T`, `I`, `ArrowUp`/`ArrowDown`. | `SlotStage.ts`, `ReelColumn.ts`, `ReelGridView.ts`, `main.ts` |
| 5 | **WebP Texture Atlas Pipeline** | Extended `normalize-assets.mjs` to pack all 9 `512×512` assets into a single `426.8 KB` `symbols.webp` + `symbols.json` TexturePacker manifest with schema validation and PNG fallback. | `scripts/normalize-assets.mjs`, `assets.ts` |
| 6 | **Loading Progress Bar & Font Wait** | Awaits `document.fonts.ready` (with 1.2s safety timeout) and drives a live `%` golden progress bar during `Assets.load`. | `assets.ts`, `SlotStage.ts`, `main.ts` |
| 7 | **Fullscreen Toggle** | Feature-detects `document.fullscreenEnabled` (hidden on unsupported iOS Safari) and toggles `FS` / `EXIT FS`. | `HudView.ts`, `main.ts` |
| 8 | **Currency & Locale Launch Params** | Pure `parseLaunchConfig` + `formatCredits` via `Intl.NumberFormat` (`?currency=EUR&locale=de-DE`). | `core/format.ts`, `HudView.ts`, `Overlays.ts` |
| 9 | **UKGC & Reality Check Compliance** | `?ukgc=1` enforces `minSpinMs` (default `2500ms`) and disables `AUTO`/`TURBO`/Quick Stop; `?realityCheckMin=15` triggers `REALITY CHECK` modal. | `core/format.ts`, `GameController.ts`, `HudView.ts` |
| 10 | **RGS Transport & Disconnect Recovery** | `GameBackend` contract with `LocalSlotBackend` and `RgsSlotBackend` (idempotent `Idempotency-Key`, retries, timeout, `RgsTransportError` -> `CONNECTION LOST` recovery). | `core/backend.ts`, `GameController.ts`, `main.ts` |

## Bug Caught & Fixed During Testing

- **Async `backend.spin()` HUD-Lock Timing:** When `SlotEngine.spin()` moved behind `async GameBackend.spin()`, `executeSpin()` initially called `updateHud(..., controlsLocked = true)` *after* `await this.backend.spin()`. During an async RGS request, this left a microtask/network window where the HUD was still unlocked and broke 2 async mid-spin flow tests.
- **Fix:** Moved the synchronous pre-flight `updateHud(..., true, ...)` call *before* `await this.backend.spin()` in `GameController.ts`, and updated the 2 mock-async tests in `gameFlow.test.ts` to yield 1 microtask before asserting `SPINNING` / `resolveSpin`.

## Verification
- `vitest run`: **8/8 files, 31/31 tests passing** (added `format.test.ts`, `backend.test.ts`, `storage.test.ts`, and UKGC/Reality Check/RGS disconnect tests in `gameFlow.test.ts`).
- `tsc --noEmit && npm run build`: clean TypeScript + Vite production bundle.
- `! grep -rn "pixi" src/core/`: 0 matches (core remains 100% engine/DOM-free).
