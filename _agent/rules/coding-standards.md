# Coding Standards

*Scope: Applies when the project involves code, features, or prototypes. Skip irrelevant items for pure learning or documentation projects.*

## 1. Contracts & Failure Modes First
- Define inputs, outputs, schemas, and error handling before writing core logic.
- Classify errors clearly:
  - **Retryable transient errors** (e.g., rate limits, temporary timeouts) -> bounded retry with backoff/jitter.
  - **Fail-fast permanent errors** (e.g., invalid input, auth failure) -> stop immediately with clear error context.
- Enforce explicit timeouts, idempotency where side effects exist, and step or concurrency budgets for loops/agents.

## 2. Offline-Ready Defaults
- Prefer deterministic mocks or zero-cost local fallbacks so work runs and tests cleanly offline without paid API keys or flaky network dependencies.

## 3. Separate Docs from Code
- Keep `.md` docs focused on concepts, structure, tradeoffs, and clickable file links—avoid long inline code dumps.
- Put concise architectural comments directly above classes, methods, and functions in source code.

## 4. UI & State-Machine Hygiene *(interactive UIs only)*
- Provide working Stop and Reset controls for any automated, loop, or demo mode so initial state is restored cleanly.
- Audit button and control enable/disable states across every transition so rapid or out-of-order clicks cannot break state.
- Handle window resize, mobile/HiDPI crispness, and tab visibility/minimize events cleanly.
- Format displayed numbers cleanly (omit redundant trailing `.00` unless required).

## 5. Surgical Changes
- Make minimal, targeted fixes when polishing or fixing bugs. Never rewrite working systems from scratch without approval in [PLAN.md](../../docs/PLAN.md).

---

## Rule History

| Date | Change |
| :--- | :--- |
| Initial | Contracts-first, offline defaults, docs/code separation, UI hygiene, and surgical fix rules. |
