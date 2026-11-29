# ADR-0012: Manifest, lifecycle and failure isolation

- **Status:** accepted
- **Date:** 2026-11-29

## Decision

- Manifests load eagerly. `activate(host)` runs lazily on activation events.
- Each contribution is its own chunk.
- The registry sorts by `dependsOn`.
- A failed plugin is marked `failed`. Its dependents fail too. The app goes on.
- Each widget instance has its own error boundary.

## Why

- A plugin must never stop the app.

## Consequences

- Settings → Plugins shows each plugin's status and error.

## Rejected

- Eager activation of all plugins.
