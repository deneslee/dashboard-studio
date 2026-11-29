# ADR-0007: A dashboard is one versioned JSON document

- **Status:** accepted
- **Date:** 2026-11-29

## Decision

- The document is a tree of sections. Grid sections hold widget instances.
- Each instance stores `type` and `configVersion`.
- One Convex document per dashboard. Optimistic concurrency through `revision`.
- Explicit edit mode and save. History table. Undo and redo through patches.
- No real-time co-editing in v1. Nesting depth 2 at most. Store `lg` layout only.

## Why

- Export, import, templates, undo and AI-generated dashboards come almost free.

## Consequences

- The editor store never holds a second source of truth.

## Rejected

- Normalized tables per section and widget.
