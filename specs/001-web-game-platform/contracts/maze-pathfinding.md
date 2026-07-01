# Contract: Maze Pathfinding Game

**Feature**: [spec.md](../spec.md) | **Date**: 2026-07-01

## Goal

Move the player from **Start** to **Goal** through open cells of a maze.

## Controls

- Move: Up / Down / Left / Right
- Restart: Restart level
- Hint: Request a hint (progressive, non-spoiler)
- Exit: Return to game list

## Rules

- The player MUST NOT move into walls or outside the grid.
- A level is **completed** when player position equals the goal cell.
- The game SHOULD track elapsed time and move count.
- Hints SHOULD be limited (e.g., count per level) and presented as guidance.

## Educational Explanation (MVP)

- **Hint**: Provide a next step that remains on a shortest path from current position to goal.
- **Post-round explanation**: Explain in simple terms that the hint uses a “layer by layer search”
  to ensure the path is shortest in number of moves on a grid.

## Outcomes

On round end, return a result containing:

- success (true/false)
- timeMs
- moveCount
- usedHints (true/false)
