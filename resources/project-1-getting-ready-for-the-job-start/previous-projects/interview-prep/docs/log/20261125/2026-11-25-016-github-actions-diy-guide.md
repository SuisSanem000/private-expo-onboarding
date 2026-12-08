# Response 016 — Added Beginner Step-by-Step GitHub Actions Setup Guide

**Date:** 2026-11-25

---

- Expanded [`docs/game-doc/github-actions-ci-cd.md`](../../game-doc/github-actions-ci-cd.md) with **Section 4: How to Set This Up Yourself From Scratch (For `game/` in This Repo)**, walking through:
  1. Why `base: './'` in `vite.config.ts` is needed for `/dev/`.
  2. Enabling GitHub Pages (`Source: GitHub Actions`).
  3. How `.github/workflows/deploy-dev.yml` works line-by-line (`paths: ['game/**']`, `working-directory: game`, staging `game/dist/*` into `_site/dev/`, and the 3 official Pages actions).
  4. Pushing to `main` and watching the workflow deploy.
- Committed and pushed to `origin/main`.
