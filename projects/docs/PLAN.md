# Project Plan

Active plan for major work inside [`work/`](../). Update this file and get user approval before executing large tasks.

## Table of Contents

- [Goal](#goal)
- [Scope & Non-Goals](#scope--non-goals)
- [Ordered Steps](#ordered-steps)
- [Verification](#verification)
- [Deep Specs](#deep-specs)

---

## Goal

`<Describe the outcome of the current milestone in 1-3 clear sentences.>`

---

## Scope & Non-Goals

- **In Scope:** `<List what this milestone will deliver inside work/.>`
- **Out of Scope (Non-Goals):** `<List what will NOT be done in this milestone.>`

---

## Ordered Steps

1. `<Step 1 — study existing files in work/ and resources/>`
2. `<Step 2 — draft or update deliverables inside work/>`
3. `<Step 3 — verify outputs and update work/docs/STATE.md>`

---

## Verification

- Confirm all deliverables exist inside [`work/`](../) and meet [`work/docs/rules.md`](rules.md).
- Confirm root harness folders ([`_agent/`](../../_agent/), [`.harness/`](../../.harness/), [`.gemini/`](../../.gemini/)) were left untouched unless explicitly requested.
- Confirm all relative links resolve cleanly.
- Run [`check-harness.sh`](../../.harness/scripts/check-harness.sh) and confirm zero violations.

---

## Deep Specs

For complex or multi-part deliverables that need strict acceptance criteria and a cold review before execution, copy [`000-template-spec.md`](../../.harness/specs/000-template-spec.md) into [`work/docs/`](.) as `NNN-<slug>-spec.md` and follow [`spec-and-cold-review`](../../.harness/skills/spec-and-cold-review/SKILL.md).
