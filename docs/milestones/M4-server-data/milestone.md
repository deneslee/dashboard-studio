---
id: M4
title: Server datasources and write-back
rank: 4
status: planned
depends: [M3]
---

# M4: Server datasources and write-back

**Goal:** Connect real data safely.

## Scope

- Connections and encrypted secrets in Convex.
- Server runtime for datasources (Node actions).
- First database plugin.
- Mutations through server actions with role checks.
- Roles: members and role management.

## Done when

- A form writes a row to a database, and a viewer cannot run an editor-only action.

## Research

- Which database first (Postgres, BigQuery, Athena)?
- Secret encryption: Convex env key or a KMS?
