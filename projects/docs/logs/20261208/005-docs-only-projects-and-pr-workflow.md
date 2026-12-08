# Projects 1 & 2 Now `.md`-Only + Feature-Branch PR Workflow Active

Converted **Project 2** to match **Project 1** as a pure `.md`-only study library, switched `Git Mode` to `private-remote`, pushed on a new feature branch, and opened Pull Request #1.

## Table of Contents

- [1. Answer on Your Previous PR & Branch Question](#1-answer-on-your-previous-pr--branch-question)
- [2. Project 2 Converted to `.md`-Only Study Guides](#2-project-2-converted-to-md-only-study-guides)
- [3. Project 1 Confirmed `.md`-Only Study Guides](#3-project-1-confirmed-md-only-study-guides)
- [4. Verification & Next Step](#4-verification--next-step)
- [Glossary](#glossary)

---

## 1. Answer on Your Previous PR & Branch Question

- **What happened on the previous change (`9026ee9`):** Yes, a new feature branch (`feat/p1-job-prep-docs`) was created, **but no PR was opened** because `Git Mode` in [`STATE.md`](../../STATE.md) was still set to `local-only`.
- **What is fixed from now on:** `Git Mode` in [`STATE.md`](../../STATE.md) is now set to **`private-remote`**, and [`rules.md`](../../rules.md) enforces the branch + PR workflow. From now on, every change will commit to a new feature branch (`feat/...` or `fix/...`), push to `origin`, and open a Pull Request via `gh pr create`.
- **Current Pull Request:** [Pull Request #1 on `feat/docs-only-projects-1-and-2`](https://github.com/SuisSanem000/private-expo-onboarding/pull/1) (`https://github.com/SuisSanem000/private-expo-onboarding/pull/1`).

---

## 2. Project 2 Converted to `.md`-Only Study Guides

Removed all TypeScript/Vite code files from [`projects/p2-pixijs-mastery/`](../../../p2-pixijs-mastery/) and built a clean **10-file `.md`-only library** (`1` hub + `5` topic folders, `9` guides) covering Serhii's PixiJS v8 onboarding links and playbook:

Start here: [`projects/p2-pixijs-mastery/README.md`](../../../p2-pixijs-mastery/README.md)

| Folder | Guides |
| :--- | :--- |
| [`01-v8-architecture-and-setup/`](../../../p2-pixijs-mastery/01-v8-architecture-and-setup/) | [`async-init-and-v7-to-v8-migration.md`](../../../p2-pixijs-mastery/01-v8-architecture-and-setup/async-init-and-v7-to-v8-migration.md)<br>[`scene-graph-ticker-and-lifecycle.md`](../../../p2-pixijs-mastery/01-v8-architecture-and-setup/scene-graph-ticker-and-lifecycle.md) |
| [`02-rendering-and-draw-call-batching/`](../../../p2-pixijs-mastery/02-rendering-and-draw-call-batching/) | [`draw-call-batching-and-state-breaks.md`](../../../p2-pixijs-mastery/02-rendering-and-draw-call-batching/draw-call-batching-and-state-breaks.md)<br>[`texture-atlases-and-asset-management.md`](../../../p2-pixijs-mastery/02-rendering-and-draw-call-batching/texture-atlases-and-asset-management.md) |
| [`03-graphics-text-and-caching/`](../../../p2-pixijs-mastery/03-graphics-text-and-caching/) | [`graphics-context-and-v8-vectors.md`](../../../p2-pixijs-mastery/03-graphics-text-and-caching/graphics-context-and-v8-vectors.md)<br>[`bitmap-text-and-cache-as-texture.md`](../../../p2-pixijs-mastery/03-graphics-text-and-caching/bitmap-text-and-cache-as-texture.md) |
| [`04-memory-culling-and-zero-gc/`](../../../p2-pixijs-mastery/04-memory-culling-and-zero-gc/) | [`zero-gc-ticker-and-object-pooling.md`](../../../p2-pixijs-mastery/04-memory-culling-and-zero-gc/zero-gc-ticker-and-object-pooling.md)<br>[`culling-and-gpu-cleanup.md`](../../../p2-pixijs-mastery/04-memory-culling-and-zero-gc/culling-and-gpu-cleanup.md) |
| [`05-profiling-and-bug-hunt-review/`](../../../p2-pixijs-mastery/05-profiling-and-bug-hunt-review/) | [`performance-profiling-and-bug-hunt-guide.md`](../../../p2-pixijs-mastery/05-profiling-and-bug-hunt-review/performance-profiling-and-bug-hunt-guide.md) |

---

## 3. Project 1 Confirmed `.md`-Only Study Guides

[`projects/p1-job-prep/`](../../../p1-job-prep/) contains **12 `.md` files** (`1` [`README.md`](../../../p1-job-prep/README.md) + `6` topic folders with `11` guides) and **zero** non-`.md` files. Cross-links from Project 1 to Project 2 now point to [`projects/p2-pixijs-mastery/README.md`](../../../p2-pixijs-mastery/README.md).

---

## 4. Verification & Next Step

- **Verified:** `0` non-`.md` files across [`p1-job-prep/`](../../../p1-job-prep/) (`12` `.md` files) and [`p2-pixijs-mastery/`](../../../p2-pixijs-mastery/) (`10` `.md` files); all `25` checked workspace `.md` files passed `Table of Contents`, `Glossary`, `kebab-case`, and relative-link checks; [`resources/`](../../../../resources/) remains untouched.
- **Next Step:** Review and merge [Pull Request #1](https://github.com/SuisSanem000/private-expo-onboarding/pull/1) on GitHub, read through [`projects/p2-pixijs-mastery/README.md`](../../../p2-pixijs-mastery/README.md) and [`projects/p1-job-prep/README.md`](../../../p1-job-prep/README.md), and tell me whenever you want to implement code after learning!

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **`private-remote`** | `Git Mode` setting in [`STATE.md`](../../STATE.md) where changes commit on feature branches, push to `origin`, and open Pull Requests via `gh pr create`. |
| **Docs-Only First** | Structuring both projects solely as `.md` study guides so you learn every concept before writing implementation code. |
