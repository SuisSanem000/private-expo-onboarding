# Added Git Workflow Rule (Feature Branches & PRs)

Added the **Feature Branches & Pull Requests** workflow rule to the workspace's canonical always-on rules file and applied it immediately by committing on a feature branch.

## Table of Contents

- [1. Where the Rule Was Added](#1-where-the-rule-was-added)
- [2. Git Mode & Next Step](#2-git-mode--next-step)
- [Glossary](#glossary)

---

## 1. Where the Rule Was Added

| Target File | Section Updated | Why Here |
| :--- | :--- | :--- |
| [`core-ai-agent-rules.md`](../../../../_agent/rules/core-ai-agent-rules.md) | `6. Version Control When Using Git` & `Rule History` | Single canonical always-on rules file for this repository (avoids duplicating rules into extra root files like `AGENTS.md` or `.antigravityrules`). |

Added rule summary:
- **Never commit or push directly to `main`.**
- Always create a feature branch (`feat/...` or `fix/...`), push the branch, and open a Pull Request via `gh pr create` so GitHub Copilot automatically reviews the diff before merging.
- Aligned `Git Mode` (`local-only`, `private-remote`, `public-deliverable`) with feature-branch commits.

---

## 2. Git Mode & Next Step

- Following the new rule immediately, this update was committed on a new feature branch **`feat/git-workflow-branch-pr-rule`** instead of `main`.
- Because `Git Mode` in [`STATE.md`](../../STATE.md) is currently set to **`local-only`**, the branch was **not** pushed and `gh pr create` was **not** run.
- **Question:** Would you like to switch `Git Mode` in [`STATE.md`](../../STATE.md) to `private-remote` so agents push feature branches and open Pull Requests via `gh pr create` automatically?

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **Feature Branch** | A separate Git branch (such as `feat/...` or `fix/...`) used for changes instead of committing directly to `main`. |
| **PR (Pull Request)** | A request on GitHub to review and merge a feature branch into `main` (here, with automatic GitHub Copilot diff review). |
