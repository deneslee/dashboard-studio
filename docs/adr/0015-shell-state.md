# ADR-0015: Shell state model

- **Status:** accepted
- **Date:** 2026-11-29

## Decision

- Sidebar: `size` (expanded, compact, hidden), `placement` (docked, overlay), `revealOnHover` (compact or hidden only), `width` (expanded only, resizable).
- Context bar: the same, without hover. v1 uses tabs. Dropdowns can come later as a setting.
- Mobile: both bars are overlay drawers.
- A pure reducer wrapped by Zustand. Saved per user in localStorage first.

## Why

- A pure reducer is easy to test and to port.

## Consequences

- Contributions add context bar tabs, filtered by route.

## Rejected

- Header dropdowns in v1.
