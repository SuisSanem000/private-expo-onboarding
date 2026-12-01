---
name: bootstrap-and-plan
description: >-
  Use this skill when starting in a freshly copied template or beginning any
  new project, feature, R&D prototype, or learning track to initialize project
  docs from chat context, clarify boundaries, and draft PLAN.md before work.
---

# Bootstrap & Plan Workflow

Run this workflow when initializing a copied template or starting a new task.

## Steps

1. **Read Context First**
   - Read the user's chat prompt, existing files in `docs/`, and any files in `resources/` (strictly read-only).
   - Check rules in [workspace-and-naming.md](../../rules/workspace-and-naming.md) and [planning-and-communication.md](../../rules/planning-and-communication.md).

2. **Initialize Fresh Template Docs *(first prompt only)***
   - Replace starter text in [README.md](../../../README.md) and [STATE.md](../../../docs/STATE.md) using the project details from chat (set `Git Mode`; default to `local-only` if not stated).
   - Adapt [ARCHITECTURE.md](../../../docs/ARCHITECTURE.md) only if the project needs system/concept documentation; omit sections that do not fit.

3. **Clarify Boundaries & Edge Cases**
   - Before major work, identify key constraints, non-goals, and risks (e.g., error handling/budgets for code; depth/scope/target outcomes for learning or docs).

4. **Draft & Approve `PLAN.md`**
   - Write [PLAN.md](../../../docs/PLAN.md) with: goal, scope/non-goals, key risks/edge cases, ordered steps, and verification checks.
   - Wait for user approval before starting major implementation.

5. **Execute by Project Type**
   - **Code / features / R&D:** Define contracts, schemas, and deterministic offline mocks first, then implement core logic.
   - **Learning / docs:** Build concise Upper-B2 guides, working small examples, and plain-English glossaries without bloat.
   - Hand off to [verify-work](../verify-work/SKILL.md) and [log-and-sync](../log-and-sync/SKILL.md).
