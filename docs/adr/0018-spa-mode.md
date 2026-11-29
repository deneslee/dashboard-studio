# ADR-0018: TanStack Start in SPA mode

- **Status:** accepted
- **Date:** 2026-11-29

## Decision

- Use TanStack Start with SSR off for the app.

## Why

- The app is behind auth, the Convex client is reactive, and widgets need `window`.

## Consequences

- SSR per route stays possible later (for example public pages).

## Rejected

- SSR for all routes.
- TanStack Router without Start (old repo).
