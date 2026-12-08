# Response 012 — Where Every Symbol Came From (Nothing Downloaded)

**Date:** 2026-11-25

---

- **Nothing was downloaded from external sites.**
- **From `resources/slot_game_assets/` (9 files):** All 4 gems (red, blue, green, purple), all 4 letters (`A`, `K`, `Q`, `J`), and `symbol_overlay.png` came directly from the files EXCO sent you.
- **Generated in code (`WILD` & `SCATTER`):** EXCO's brief explicitly invited adding extra symbols (*"feel free to add any other assets you like (extra symbols such as wilds or scatters...)"*), so we drew `WILD` and `SCATTER` procedurally in [`game/src/presentation/assets.ts`](../../../game/src/presentation/assets.ts) (`createEmblemTexture`) using HTML5 Canvas to match your gold-and-ruby assets.
