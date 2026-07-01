# Contract: Game Module

**Feature**: [spec.md](../spec.md) | **Date**: 2026-07-01

## Purpose

Define how the platform discovers, lists, launches, and shuts down a mini game module.

## Game Metadata

Each game MUST provide metadata used for discovery and child-friendly presentation:

- id (stable)
- title
- description (short, child-friendly)
- ageRange
- learningConcept
- featured (optional)

## Lifecycle

The platform treats each game as a module with a runtime instance:

1. **Create**: Platform creates a new game instance with initial configuration.
2. **Start**: Game starts a new session and returns initial immutable level data and mutable state.
3. **Tick**: Platform drives time updates (delta ms).
4. **Input**: Platform forwards high-level input events (direction, confirm, pause, hint).
5. **Render**: Game renders into a Canvas context via a rendering adapter.
6. **Stop/Dispose**: Game releases resources and finalizes session result.

## Educational Feedback

Games that support learning mode SHOULD provide:

- a short post-round explanation string (child-friendly)
- optional progressive hints (does not fully spoil the solution at once)

## Persistence Boundary

- Game modules MUST NOT write to storage directly.
- Game modules MAY return progress updates (structured data) for the platform to persist.

## Failure Handling

- If a game fails to initialize, the platform MUST show a safe error state and allow returning to the game list.
