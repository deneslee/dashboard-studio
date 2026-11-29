# ADR-0021: Testing and the conformance kit

- **Status:** accepted
- **Date:** 2026-11-29

## Decision

- Vitest through `vp`.
- `@studio/sdk/testing`: `testPlugin`, `testWidget`, `testDatasource`.
- Unit tests for pure TS packages and the shell reducer.
- One Playwright test for the M1 main path.

## Why

- The conformance kit checks every plugin against the contract in the same way.

## Consequences

- Each plugin runs the kit in its own tests.
