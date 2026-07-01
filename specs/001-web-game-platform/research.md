# Research: Web Mini-Game Platform

**Feature**: [spec.md](./spec.md) | **Plan**: [plan.md](./plan.md) | **Date**: 2026-07-01

## Decisions

### 1) Canvas for gameplay rendering

- **Decision**: Use a single HTML Canvas as the primary gameplay surface.
- **Rationale**: Canvas is ideal for grid-based maze visuals, supports smooth animation, and keeps
  UI concerns separate from deterministic game logic.
- **Alternatives considered**:
  - DOM-based grid rendering: simpler at first but can cause reactive churn and frame drops.
  - WebGL: overkill for MVP; higher complexity.

### 2) Naive UI for platform UI components

- **Decision**: Use Naive UI for app shell components (layout, cards, buttons, dialogs, typography).
- **Rationale**: Provides consistent, accessible UI primitives and speeds up iteration on child-friendly
  layouts (large buttons, clear dialogs).
- **Alternatives considered**:
  - Custom CSS-only UI: more time to reach a polished, consistent UI.
  - Another UI kit: not aligned with the explicit constraint.

### 3) Deterministic “logic first” architecture

- **Decision**: Keep algorithms and core game rules as pure modules (no DOM, timers, storage calls).
- **Rationale**: Enables unit tests and aligns with constitution principles (comment core logic,
  deterministic rules, isolated side effects).
- **Alternatives considered**:
  - Put gameplay state in Vue components directly: faster to prototype but harder to test and reuse.

### 4) MVP game: Maze pathfinding (shortest path)

- **Decision**: The featured MVP game is a maze with start/goal where the player navigates; the platform
  can show “hint” explanations based on a shortest-path algorithm.
- **Rationale**: Highly visual, intuitive for children, and maps cleanly to classic algorithms.
- **Alternatives considered**:
  - Sorting/drag game: good later, but less “adventure” for kids.
  - Binary search “higher/lower”: educational but less visually engaging.

### 5) Pathfinding algorithm choice for teaching

- **Decision**: Use BFS shortest path on a grid for MVP explanations and hints.
- **Rationale**: BFS is easy to explain (layer by layer), always finds the shortest path in unweighted
  grids, and is easy to visualize.
- **Alternatives considered**:
  - A*: faster for large mazes but requires heuristics explanation.
  - Dijkstra: more general but unnecessary for unweighted grid movement.

### 6) Maze generation approach

- **Decision**: Use a simple randomized depth-first carving (backtracking) to generate mazes.
- **Rationale**: Produces good mazes with small code surface and can be made deterministic via a seed.
- **Alternatives considered**:
  - Prim/Kruskal: also valid but more bookkeeping for MVP.

## Key Implementation Implications (for planning)

- Canvas needs a stable render loop (requestAnimationFrame) and a clear separation between:
  - immutable level definition (maze layout)
  - mutable session state (player position, elapsed time, moves)
  - rendering (Canvas drawing only)
- Educational content should be tied to meaningful events:
  - after completing a level: “why this path is shortest”
  - on hint request: “next step that stays on a shortest path”
- Child-friendly UI decisions to bake in early:
  - large tap targets, clear typography, minimal text blocks
  - gentle feedback (no harsh failure states), quick restart

## Open Risks

- Long sessions in a browser can drift in timing; mitigate by using delta time from animation frames.
- Canvas scaling on high-DPI devices needs care to avoid blurry graphics.
