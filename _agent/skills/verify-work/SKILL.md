---
name: verify-work
description: >-
  Use this skill before claiming any task, feature, prototype, learning guide,
  or deployment is complete. Adapts checks to code or non-code projects.
---

# Verify Work

Never claim completion without direct verification. Run the checks that match the project type.

## Steps

1. **Scope & Naming Check *(all projects)***
   - Compare deliverables against [PLAN.md](../../../docs/PLAN.md).
   - Confirm `lowercase-with-dashes` naming for managed folders/files and confirm `resources/` is completely untouched.

2. **Code & Runtime Checks *(skip if non-code project)***
   - Run build, static checks (typecheck/lint), and offline automated tests.
   - Run the app, server, or CLI locally and test real flows (for interactive UIs: Stop/Reset controls, button enable/disable states, resize/mobile/HiDPI, clean numbers, and tab visibility).
   - Fix all issues locally before pushing CI/CD or deploying.

3. **Docs & Links Check *(all projects)***
   - Confirm writing is concise Upper-B2 English with glossaries for unfamiliar terms.
   - Verify every relative markdown link resolves and test any documented commands or snippets.

4. **Diff & Reality Check**
   - Inspect `git status` and `git diff` for dead code, stray files, or leaked secrets.
   - Fix root causes (never weaken tests) and re-run checks until clean.
   - Confirm [README.md](../../../README.md) and [STATE.md](../../../docs/STATE.md) reflect the real state.
