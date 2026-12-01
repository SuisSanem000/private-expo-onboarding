# Workspace & Naming Rules

Follow these rules across any project type (full app, single feature, R&D prototype, or learning track).

## 1. First-Prompt Bootstrap
- When working in a freshly copied template, adapt [README.md](../../README.md), [STATE.md](../../docs/STATE.md), [PLAN.md](../../docs/PLAN.md), and (when relevant) [ARCHITECTURE.md](../../docs/ARCHITECTURE.md) directly from the user's first chat message.
- Omit any sections or tooling steps that do not apply to the project type.

## 2. Read-Only `resources/` Boundary
- **NEVER** create, edit, move, rename, or delete anything inside `resources/`.
- Treat `resources/` as user-owned reference material only. When code needs a file or asset from `resources/`, copy it into a working folder and leave `resources/` untouched.

## 3. Naming Convention (`lowercase-with-dashes`)
- Use `lowercase-with-dashes` (kebab-case) for all managed folders, docs, scripts, logs, and assets.
- **Exceptions:** Standard uppercase doc entry points (`README.md`, `TEMPLATE_GUIDE.md`, `ARCHITECTURE.md`, `STATE.md`, `PLAN.md`, `AGENTS.md`, `SKILL.md`) and language-required module names.

## 4. Flat, Goal-First Layout
- Never create folder shortcuts, aliases, or symlinks. Keep one canonical path per file.
- Avoid duplicate or overlapping doc/status folders; keep one clear purpose per top-level folder.
- Keep root [README.md](../../README.md) current with project status, folder map, and next step.

## 5. Clean Exports & Nested `.git` Hygiene
- When exporting a standalone or public deliverable from a private workspace, decouple it completely: exclude `resources/`, private logs, and internal AI notes.
- Ignore or clean nested `.git/` folders outside `resources/` so parent Git tracking stays clean.

---

## Rule History

| Date | Change |
| :--- | :--- |
| Initial | Workspace layout, first-prompt bootstrap, read-only `resources/`, naming, and clean export rules. |
