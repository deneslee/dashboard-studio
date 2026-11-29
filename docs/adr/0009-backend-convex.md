# ADR-0009: Convex backend, Convex Auth v2

- **Status:** accepted
- **Date:** 2026-11-29

## Decision

- Convex is the only backend and store. A swappable backend is a non-goal.
- Ports only at the host API that plugins see.
- Auth: Convex Auth v2. Search: Convex full-text search. RAG: `@convex-dev/rag`.
- Plugin backend parts are Convex components, wired at build time.
- Local Convex for development.

## Why

- A full backend abstraction costs a lot, because reactive queries reach the frontend.
- Convex Auth is the quickest path and covers one workspace.

## Consequences

- Move to Better Auth only if orgs, 2FA or admin features are needed. Auth stays behind the `auth` service.
- M1 checks that Convex Auth v2 is stable.

## Rejected

- Better Auth now.
- A record-provider abstraction with browser storage (old repo).
