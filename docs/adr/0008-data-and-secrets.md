# ADR-0008: Decoupled datasources, server-side secrets

- **Status:** accepted
- **Date:** 2026-11-29

## Decision

- Datasources are plugins. Widgets read `DataFrame`s and never fetch.
- Port `DataFrame` and `query(spec, ctx, signal)` from the old repo.
- `runtime: browser | server`. Server queries run in Convex Node actions.
- Secrets are encrypted on the server, per workspace, never sent to the client.
- No browser vault and no relay in v1.

## Why

- The workspace shares dashboards, so it must share connections.
- Decoupling lets us swap ECharts for Recharts, or Postgres for R, on one side only.

## Consequences

- Cloud Convex cannot reach local-network databases. A relay plugin can come later.

## Rejected

- Browser vault with a relay (old repo).
