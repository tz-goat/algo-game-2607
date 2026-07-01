<!--
Sync Impact Report
- Version change: template placeholder → 1.0.0
- Modified principles: N/A (initialization from template)
- Added sections: Core Principles, Engineering Standards, Development Workflow, Governance (all finalized)
- Removed sections: N/A
- Templates requiring updates:
  - ✅ Reviewed (no changes needed): .specify/templates/plan-template.md
  - ✅ Reviewed (no changes needed): .specify/templates/spec-template.md
  - ✅ Reviewed (no changes needed): .specify/templates/tasks-template.md
- Follow-up TODOs: N/A
-->

# algo-games-0701 Constitution

## Core Principles

### I. Code Cleanliness (NON-NEGOTIABLE)
- Code MUST remain tidy: consistent naming, small modules, minimal duplication, no dead code.
- Changes MUST not introduce incidental complexity (prefer straightforward data flow over cleverness).
- Refactors MUST be included when a change makes existing code harder to read or extend.

### II. Comment the Core Game Logic (NON-NEGOTIABLE)
- Core game logic MUST have explanatory comments/JSDoc:
  - Rules/constraints, scoring, state machines, algorithms, RNG, timing/loop behavior.
  - Prefer "why/how" over "what" for obvious lines; keep comments in sync with code.
- UI wiring (Vue templates, trivial computed bindings) SHOULD avoid noisy comments.

### III. Deterministic, Testable Game Rules
- Game rules SHOULD be implemented as deterministic functions/modules, separated from UI concerns.
- Side effects (DOM, timers, storage, network) MUST be isolated behind thin adapters.
- Any bug fix in core logic SHOULD be accompanied by a unit test reproducing it.

### IV. Performance First for Gameplay
- Gameplay MUST target smooth interaction (aim for stable 60fps where practical).
- Avoid avoidable reactive churn: keep hot loops out of Vue rendering and stores.
- Use requestAnimationFrame for frame-based updates; avoid blocking the main thread.

### V. Quality Gates on Every Change
- Code MUST pass type-check and unit tests before merge.
- Prefer fixing warnings and failing checks immediately instead of deferring.
- Dependencies MUST be minimal and justified; avoid adding libraries for trivial needs.

## Engineering Standards

- Stack: Vue 3 + Vite + TypeScript + Pinia.
- Tooling gates (must be green for merge): `npm run type-check`, `npm run test:unit`, `npm run build`.
- Core logic placement: prefer `src/` modules and Pinia stores; keep Vue components focused on presentation.
- Public client code MUST NOT contain secrets; treat all client state as user-controlled input.

## Development Workflow

- PRs MUST be small enough to review; large changes require clear decomposition.
- Review checklist:
  - Core logic changes include comments/JSDoc per Principle II.
  - Core logic changes are deterministic and testable per Principle III.
  - Type-check, tests, and build are green per Principle V.
- Prefer incremental improvements: ship an MVP loop, then polish, then optimize.

## Governance
<!-- Example: Constitution supersedes all other practices; Amendments require documentation, approval, migration plan -->

- This constitution supersedes all other development preferences for this repository.
- All code reviews MUST check compliance with the Core Principles.
- Amendments:
  - Changes MUST be made via PR updating `.specify/memory/constitution.md`.
  - The PR description MUST explain rationale and expected impact.
- Versioning policy:
  - MAJOR: Removes or redefines a non-negotiable rule, or changes governance requirements.
  - MINOR: Adds a new principle/section or materially expands constraints.
  - PATCH: Clarifies wording or adds examples without changing meaning.

**Version**: 1.0.0 | **Ratified**: 2026-07-01 | **Last Amended**: 2026-07-01
