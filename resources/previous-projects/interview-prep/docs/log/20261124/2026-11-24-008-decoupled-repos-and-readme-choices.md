# Response 008 — Decoupled Repositories & Added Technical Choices to README

**Date:** 2026-11-24

---

## 1. Full Repository Decoupling

- **Removed `live` remote** from this private prep repository (`git remote remove live`).
- **Verified zero overlap:**
  - `SuisSanem000/exco-game-studio-interview-prep` (**Private**) only has `origin` pointing to itself.
  - `SuisSanem000/royal-jewel-vault-slot` (**Public**) is a completely independent repository containing only the slot game code, assets, tests, `README.md`, and GitHub Pages workflow—zero `resources/`, zero personal info, and zero shared Git remote/history links to this prep repo.

---

## 2. Added Technical Choices to `royal-jewel-vault-slot/README.md`

Added a **Technical Choices & Design Rationale** section explaining:
- Strict `src/core/` vs. `src/presentation/` separation (`PresentationAdapter` for easy RGS/server swap)
- PixiJS v8 + GSAP pairing (60fps masked reel Ticker + declarative bounce/interruptible timelines)
- Guarded `GameStateMachine` (`ALLOWED_TRANSITIONS`)
- Proactive asset normalization & `512×512` optimization + procedural `WILD`/`SCATTER`
- Zero-dependency procedural Web Audio SFX
- Deterministic `SeededRng` + Vitest (`10/10` tests) + GitHub Actions CI/CD
