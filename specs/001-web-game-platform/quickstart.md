# Quickstart: Web Mini-Game Platform

**Feature**: [spec.md](./spec.md) | **Plan**: [plan.md](./plan.md) | **Date**: 2026-07-01

## Prerequisites

- Node.js (per `package.json` engines)
- npm

## Setup

```bash
npm install
```

## Run (Development)

```bash
npm run dev
```

## Validate MVP Flow

1. Open the app home page.
2. Confirm the game list is visible with at least one featured entry: Maze Pathfinding.
3. Start the maze game.
4. Confirm the game shows a clear goal and controls.
5. Play until reaching the goal; confirm a result screen appears with a next action.
6. Request a hint; confirm it provides guidance without revealing the full solution.
7. After completing a round, confirm an educational explanation is shown in child-friendly language.
8. Set a session time limit (or break reminder) and confirm the app notifies and provides a graceful stop/break flow.

## Run Checks

```bash
npm run type-check
npm run test:unit
npm run build
```

## References

- [Game module contract](./contracts/game-module.md)
- [Maze game contract](./contracts/maze-pathfinding.md)
- [Data model](./data-model.md)
