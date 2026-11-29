# ADR-0002: One workspace, many users, three roles

- **Status:** accepted
- **Date:** 2026-11-29

## Decision

- v1 has one workspace and many users with auth.
- Roles: `owner`, `editor`, `viewer`.
- Every row has `workspaceId`.

## Why

- Enough for real use. Orgs and billing cost much more.

## Consequences

- Orgs stay possible later without a data migration.
- Server actions and mutations declare `minRole`.

## Rejected

- Multi-tenant SaaS.
- An open framework for other developers.
