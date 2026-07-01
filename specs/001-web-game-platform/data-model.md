# Data Model: Web Mini-Game Platform

**Feature**: [spec.md](./spec.md) | **Plan**: [plan.md](./plan.md) | **Date**: 2026-07-01

## Entities

### Game

Represents a game entry shown in the platform.

- id: stable identifier
- title: display name
- description: short, child-friendly description
- ageRange: e.g., "6-12"
- learningConcept: e.g., "Maze pathfinding (shortest path)"
- featured: boolean
- version: game module version (for migrations of saved progress)

### ProgressProfile

Device-local progress and achievements.

- unlockedGameIds: list of game ids
- perGameProgress: map of game id → GameProgress
- lastPlayedAt: timestamp (optional)

### GameProgress

Progress scoped to a single game.

- completedTutorial: boolean
- unlockedLevelIds: list
- bestScoreByLevelId: map levelId → score (meaning depends on game)
- bestTimeMsByLevelId: map levelId → time in ms (optional)
- lastAttemptAtByLevelId: map levelId → timestamp (optional)

### SafetySettings

Device-local safety and session controls.

- sessionLimitMinutes: integer (0 means disabled)
- breakReminderMinutes: integer (0 means disabled)
- showDetailedExplanations: boolean (simple vs advanced learning text)

### GameSession

Ephemeral runtime session state (not necessarily persisted).

- id: unique per session
- gameId
- startedAt
- endedAt (optional)
- status: one of `idle | running | paused | finished | aborted`

## MVP Game: Maze Pathfinding

### MazeLevel

Immutable level definition.

- levelId
- width, height (grid size)
- seed (optional, enables deterministic generation)
- grid: wall/open layout (implementation-defined storage)
- start: (x, y)
- goal: (x, y)

### MazeSessionState

Mutable state for a maze run.

- levelId
- playerPos: (x, y)
- moveCount
- elapsedMs
- status: one of `running | finished | aborted`
- hintCount

### MazeRunResult

Computed outcome for a finished run.

- success: boolean
- timeMs
- moveCount
- usedHints: boolean

## Relationships & Constraints

- ProgressProfile MUST be device-local and resettable (FR-007, FR-008).
- SafetySettings apply across the platform and influence UI behavior (FR-011).
- MazeSessionState references MazeLevel by levelId.
- For maze hints/explanations:
  - a shortest-path solution can be computed from MazeLevel + playerPos + goal
  - hints should not fully reveal the whole path at once (US2 scenario)

## State Transitions

- GameSession: `idle → running → finished` (or `aborted`)
- MazeSessionState:
  - `running → finished` when playerPos reaches goal
  - `running → aborted` when user exits or resets
