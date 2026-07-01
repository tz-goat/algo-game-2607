---

description: "Task list for implementing Web Mini-Game Platform"
---

# Tasks: Web Mini-Game Platform

**Input**: Design documents from `/specs/001-web-game-platform/`

**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md, contracts/, quickstart.md

**Tests**: Included for core logic and MVP gameplay to satisfy quality gates and reduce regressions.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Every task includes an exact file path

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Align dependencies and scaffold the planned structure.

- [X] T001 Add Naive UI dependency to package.json and install via lockfile update (package.json, package-lock.json)
- [X] T002 Update src/main.ts to register app-level providers needed for Naive UI usage (src/main.ts)
- [X] T003 Create source directories per plan structure (src/algorithms/, src/engine/, src/games/, src/platform/, src/__tests__/)
- [X] T004 [P] Create initial platform shell entry component and wire into App.vue (src/platform/AppShell.vue, src/App.vue)
- [X] T005 [P] Add basic global styles for child-friendly typography and spacing (src/platform/styles.css, src/main.ts)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [ ] T006 Define core data types/entities used across the platform (src/platform/types.ts)
- [ ] T007 Define game module contract types aligned with contracts/game-module.md (src/games/types.ts)
- [ ] T008 Implement game registry for discovery (list + featured + launch metadata) (src/games/registry.ts)
- [ ] T009 Implement local persistence helpers and schema versioning for ProgressProfile and SafetySettings (src/platform/storage/localStorage.ts, src/platform/storage/schema.ts)
- [ ] T010 Implement Pinia store for SafetySettings (src/stores/safety.ts)
- [ ] T011 Implement Pinia store for ProgressProfile (src/stores/progress.ts)
- [ ] T012 Implement a minimal navigation/screen state (no router) for “Game List” ↔ “Game Runner” ↔ “Settings” (src/stores/ui.ts, src/platform/navigation.ts)
- [ ] T013 Implement session timer/break reminder engine abstraction (pure logic + timer adapter boundary) (src/platform/session/sessionControl.ts, src/platform/session/timerAdapter.ts)

**Checkpoint**: Foundation ready — user story implementation can now begin in parallel.

---

## Phase 3: User Story 1 - Choose & Play a Game (Priority: P1) 🎯 MVP

**Goal**: A user can open the platform, see a game list, start the Maze game, play a round, and see results.

**Independent Test**: Follow quickstart MVP flow steps 1–5 and confirm all navigation paths work without reload.

### Tests for User Story 1

- [ ] T014 [P] [US1] Unit test game registry lists the featured maze game (src/__tests__/games/registry.spec.ts, src/games/registry.ts)

### Implementation for User Story 1

- [ ] T015 [P] [US1] Build game list screen with Naive UI (cards/buttons) and featured badge (src/platform/screens/GameListScreen.vue)
- [ ] T016 [P] [US1] Build game runner screen shell with Canvas container and top controls (restart, hint, exit placeholder) (src/platform/screens/GameRunnerScreen.vue)
- [ ] T017 [US1] Wire AppShell navigation between list and runner screens (src/platform/AppShell.vue, src/stores/ui.ts)
- [ ] T018 [P] [US1] Implement Canvas renderer wrapper with resize + devicePixelRatio scaling (src/engine/canvas/canvasSurface.ts)
- [ ] T019 [P] [US1] Implement input mapping (keyboard + optional on-screen directional pad) to high-level actions (src/engine/input/inputMap.ts, src/platform/components/Dpad.vue)
- [ ] T020 [US1] Implement the game runner loop (requestAnimationFrame tick, forward input, render, stop/dispose) (src/engine/runner/gameRunner.ts)
- [ ] T021 [P] [US1] Create Maze game module entry that conforms to src/games/types.ts and registers into registry (src/games/maze/index.ts, src/games/registry.ts)
- [ ] T022 [P] [US1] Define MazeLevel and MazeSessionState structures aligned with data-model.md (src/games/maze/logic/types.ts)
- [ ] T023 [P] [US1] Implement maze generation (seeded DFS backtracking) as pure logic with JSDoc (src/games/maze/logic/generateMaze.ts)
- [ ] T024 [P] [US1] Implement movement rules and collision checking as pure logic with JSDoc (src/games/maze/logic/move.ts)
- [ ] T025 [US1] Implement maze rendering (grid, walls, player, goal) into Canvas 2D context (src/games/maze/render/renderMaze.ts)
- [ ] T026 [US1] Add “round finished” detection and result model (time, moves, usedHints placeholder) (src/games/maze/logic/result.ts, src/games/maze/index.ts)
- [ ] T027 [US1] Add results UI with “Restart” and “Back to list” actions (src/platform/components/ResultDialog.vue, src/platform/screens/GameRunnerScreen.vue)
- [ ] T028 [US1] Persist basic progress: completedTutorial=true after first completion; store bestTime/moves per level (src/stores/progress.ts, src/platform/storage/localStorage.ts)

**Checkpoint**: User Story 1 is playable end-to-end and independently testable.

---

## Phase 4: User Story 2 - Learn Through Play (Priority: P2)

**Goal**: The Maze game provides child-friendly explanations and progressive hints without fully spoiling the solution.

**Independent Test**: In the Maze game, request hints and verify they guide the next move; after finishing, verify an explanation is shown.

### Tests for User Story 2

- [ ] T029 [P] [US2] Unit test BFS shortest path returns a shortest path for simple grids (src/__tests__/algorithms/bfsShortestPath.spec.ts, src/algorithms/bfsShortestPath.ts)
- [ ] T030 [P] [US2] Unit test hint generation does not reveal full path (only next step) (src/__tests__/games/maze/hints.spec.ts, src/games/maze/logic/hints.ts)

### Implementation for User Story 2

- [ ] T031 [P] [US2] Implement BFS shortest path for grid movement as pure algorithm with JSDoc (src/algorithms/bfsShortestPath.ts)
- [ ] T032 [P] [US2] Implement progressive hint generation: compute shortest path and return only the next recommended move (src/games/maze/logic/hints.ts)
- [ ] T033 [US2] Wire “Hint” action into runner UI, enforce per-level hint count, and surface gentle messaging (src/platform/screens/GameRunnerScreen.vue, src/games/maze/index.ts)
- [ ] T034 [P] [US2] Implement educational explanation strings (simple vs detailed) tied to completion and hint usage (src/games/maze/logic/explanations.ts)
- [ ] T035 [US2] Show post-round explanation in result dialog, respecting SafetySettings.showDetailedExplanations (src/platform/components/ResultDialog.vue, src/stores/safety.ts)

**Checkpoint**: User Story 2 delivers “learn by playing” for the MVP maze game.

---

## Phase 5: User Story 3 - Kid-Friendly & Safe Experience (Priority: P3)

**Goal**: Provide child-safe UX and basic session controls; allow resetting progress.

**Independent Test**: Verify settings can enable a session time limit or break reminder and the app shows a safe, graceful stop/break flow; verify progress reset works.

### Implementation for User Story 3

- [ ] T036 [P] [US3] Build Safety Settings UI (session limit, break reminder, explanation verbosity) using Naive UI (src/platform/components/SafetySettingsModal.vue)
- [ ] T037 [US3] Wire Safety Settings modal into AppShell and persist settings (src/platform/AppShell.vue, src/stores/safety.ts, src/platform/storage/localStorage.ts)
- [ ] T038 [US3] Implement session countdown + break reminder behavior and a gentle “take a break” overlay/modal (src/platform/session/sessionControl.ts, src/platform/components/BreakModal.vue)
- [ ] T039 [US3] Enforce “no outbound links by default” within platform UI (remove external links, avoid target=_blank; audit App.vue/AppShell) (src/App.vue, src/platform/AppShell.vue)
- [ ] T040 [US3] Add “Reset Progress” action with confirmation dialog and storage wipe (src/platform/components/ResetProgressButton.vue, src/stores/progress.ts, src/platform/storage/localStorage.ts)

**Checkpoint**: User Story 3 meets the child-friendly and safety requirements for MVP.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Quality gates, performance, resilience, and release readiness.

- [ ] T041 [P] Add JSDoc/comments across core maze logic and algorithms to satisfy constitution Gate 2 (src/algorithms/*.ts, src/games/maze/logic/*.ts)
- [ ] T042 [P] Add unit tests for maze generation determinism via seed and basic invariants (src/__tests__/games/maze/generateMaze.spec.ts, src/games/maze/logic/generateMaze.ts)
- [ ] T043 Add safe error UI if a game fails to initialize or throws during run (src/platform/components/ErrorState.vue, src/engine/runner/gameRunner.ts)
- [ ] T044 Run quickstart validation steps and update quickstart.md if behavior differs (specs/001-web-game-platform/quickstart.md)
- [ ] T045 Run `npm run type-check`, `npm run test:unit`, `npm run build` and fix any failures (package.json, src/**)

---

## Dependencies & Execution Order

- Phase 1 (Setup) → Phase 2 (Foundational) → Phase 3 (US1) → Phase 4 (US2) → Phase 5 (US3) → Phase 6 (Polish)
- US2 depends on US1 (needs a working maze game + hint UI hook).
- US3 can partially proceed after Phase 2, but should be validated after US1 is playable.

## Parallel Opportunities

- Phase 1: T004, T005 can be done in parallel.
- Phase 2: T006–T013 can be partially parallelized (types → registry/storage → stores/navigation).
- US1: T015, T016, T018, T019, T021–T024 can be done in parallel (different files).
- US2: T029–T032 can be done in parallel (algorithm + tests + hint logic).

## Parallel Example: US1

```bash
# In parallel (different files):
T015 src/platform/screens/GameListScreen.vue
T018 src/engine/canvas/canvasSurface.ts
T023 src/games/maze/logic/generateMaze.ts
T024 src/games/maze/logic/move.ts
```
