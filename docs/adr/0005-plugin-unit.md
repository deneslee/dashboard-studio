# ADR-0005: Plugin = package + manifest + contributions

- **Status:** accepted
- **Date:** 2026-11-29

## Decision

- One package, one manifest, many contributions to named extension points (the VS Code `contributes` model).
- A plugin loads once. Its contributions are instantiated many times.
- `core` knows no extension points. Other packages add them with declaration merging.
- The v1 list is in architecture.md. A new extension point needs an ADR.

## Why

- One plugin often adds several things (widgets, a theme, a panel, a service).
- Declaration merging keeps `core` generic and the manifest typed.

## Consequences

- Contribution keys are `<pluginId>/<contributionId>`.

## Rejected

- One plugin = one widget.
