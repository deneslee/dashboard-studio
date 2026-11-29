# ADR-0006: Pure TS runtime, React UI, imperative widget contract

- **Status:** accepted
- **Date:** 2026-11-29

## Decision

- `core` and `dashboard` are pure TS (DOM types allowed).
- All UI is React in v1.
- Widgets implement `mount / update / unmount`. `defineReactWidget()` wraps React components.

## Why

- ECharts and 3D libraries are imperative. Recharts is React. One contract covers both.

## Consequences

- Sections and shell contributions are React-only.

## Rejected

- A React component as the widget contract.
