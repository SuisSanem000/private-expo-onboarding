# Added Physical Mobile Device QA & Blurriness Fix Details to `game/README.md`

Date: 2026-11-25

- Added a **Physical Mobile Device QA** bullet under **Testing & QA Procedures** and **Step 12 (Mobile Device QA & Polish)** in the **Engineering & QA Log** in [`game/README.md`](../../../game/README.md) (synced to `royal-jewel-vault-slot`), explicitly documenting the manual mobile hardware check that caught blurry reel symbols and how it was resolved (`1×` idle `BlurFilter` detachment with `resolution: 'inherit'`, GPU `autoGenerateMipmaps = true`, `768×768` Lanczos atlas, `512×512` emblems, and `3×` DPR support).
