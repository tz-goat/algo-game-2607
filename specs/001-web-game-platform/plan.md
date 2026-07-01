# Implementation Plan: Web Mini-Game Platform

**Branch**: `001-web-game-platform` | **Date**: 2026-07-01 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-web-game-platform/spec.md`

**Note**: This template is filled in by the `/speckit-plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Build a child-friendly web mini-game platform for entertainment + education, with an MVP game
focused on maze pathfinding. The platform UI uses Naive UI, and gameplay runs in an HTML Canvas
surface, while algorithm/game rules remain deterministic and testable outside the UI.

## Technical Context

<!--
  ACTION REQUIRED: Replace the content in this section with the technical details
  for the project. The structure here is presented in advisory capacity to guide
  the iteration process.
-->

**Language/Version**: TypeScript (project uses TS; target Node per package.json engines)

**Primary Dependencies**: Vue 3, Vite, Pinia, Naive UI (required), Canvas 2D API

**Storage**: Browser local storage (device-local progress and safety settings)

**Testing**: Vitest (unit tests)

**Target Platform**: Modern browsers (desktop + mobile)

**Project Type**: Web application (single frontend app)

**Performance Goals**: Smooth gameplay (aim for stable 60 fps for Canvas loop)

**Constraints**: Child-friendly content; no user-generated content; no outbound links by default;
device-local state; keep dependencies minimal; keep core game logic documented and testable

**Scale/Scope**: Single-user local experience; 1 featured game (maze pathfinding) as MVP; modular
game registry to add more games later

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- Gate 1: Code remains tidy (small modules, minimal duplication, no dead code).
- Gate 2: Core game logic is commented/JSDoc'd (rules, algorithms, state transitions, timing).
- Gate 3: Game rules are deterministic and testable outside UI; side effects isolated.
- Gate 4: Gameplay loop avoids main-thread stalls; prefer requestAnimationFrame for rendering.
- Gate 5: Type-check, unit tests, and build remain green before merge.

## Project Structure

### Documentation (this feature)

```text
specs/001-web-game-platform/
├── plan.md              # This file (/speckit-plan command output)
├── research.md          # Phase 0 output (/speckit-plan command)
├── data-model.md        # Phase 1 output (/speckit-plan command)
├── quickstart.md        # Phase 1 output (/speckit-plan command)
├── contracts/           # Phase 1 output (/speckit-plan command)
└── tasks.md             # Phase 2 output (/speckit-tasks command - NOT created by /speckit-plan)
```

### Source Code (repository root)
<!--
  ACTION REQUIRED: Replace the placeholder tree below with the concrete layout
  for this feature. Delete unused options and expand the chosen structure with
  real paths (e.g., apps/admin, packages/something). The delivered plan must
  not include Option labels.
-->

```text
src/
├── algorithms/          # Pure algorithms (documented, unit tested)
├── engine/              # Canvas loop, input, rendering adapters
├── games/               # Game modules + registry
├── platform/            # App shell, navigation, Naive UI components
├── stores/              # Pinia stores (progress, safety settings)
├── __tests__/           # Vitest unit tests
├── App.vue
└── main.ts
```

**Structure Decision**: Single frontend app. Keep algorithm/game rules in `src/algorithms/` and
`src/games/*/logic` as pure modules; Canvas/UI live in `src/engine/` + `src/platform/`.

## Complexity Tracking

No constitution violations anticipated.
