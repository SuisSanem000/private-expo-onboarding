# Testing & Verification Rules

Never claim work is done without verifying it directly. Match verification depth to the project type.

## 1. Verify, Never Assume
- Never report a task as complete based on code reading or assumptions alone. State only checks you actually ran and observed.

## 2. Match Verification to Project Type
- **Code, features, and apps:**
  - Run build, static checks (typecheck/lint), offline automated tests, and a live local runtime check before claiming completion or pushing CI/deploy changes.
  - Use one consistent package manager across the project; verify clean setup from scratch.
- **Learning, docs, and research:**
  - Cross-check facts against `resources/` or primary sources.
  - Run any example commands or code snippets to confirm they actually work.
  - Verify all markdown links resolve and keep notes concise.

## 3. Root-Cause Fixes & Diff Audit
- Fix underlying root causes (never weaken or silence tests) and re-verify until clean.
- Inspect `git status` and `git diff` before finishing to catch stray files, dead code, or unintended edits.

## 4. Pre-Delivery Check
- Confirm all original user goals are met, [README.md](../../README.md) and [STATE.md](../../docs/STATE.md) match reality, and no secrets or broken links remain.

---

## Rule History

| Date | Change |
| :--- | :--- |
| Initial | Direct verification, project-type-aware checks, root-cause fixes, and pre-delivery audit rules. |
