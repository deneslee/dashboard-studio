# Contract: backend

**Package:** `packages/convex`.

## Scope

- Convex is the only backend and the only store. A swappable backend is a non-goal.
- Ports exist only where plugins touch the backend: services (`auth`, `search`), datasource `server` runtime, server actions.

## Components

| Need | Choice |
|---|---|
| Auth | Convex Auth v2 (passwords, passkeys, OAuth). Better Auth only if orgs or 2FA are needed later |
| Search | Convex full-text search indexes |
| RAG | `@convex-dev/rag` |
| Plugin backend parts | Convex components, wired at build time in `convex.config.ts`, declared with the `backend` extension point |

## Tables (M1 draft)

| Table | Contents |
|---|---|
| `workspaces` | One row in v1 |
| `members` | `userId`, `workspaceId`, `role` |
| `dashboards` | `DashboardRecord` |
| `dashboardHistory` | Old versions |
| `connections` | Datasource connection settings (no secrets) |
| `secrets` | Encrypted secrets per connection. Never returned to the client |

All rows have `workspaceId`, so orgs stay possible later.

## Rules

- Every mutation checks the caller's role.
- Every dashboard save validates the document with `@studio/dashboard` and checks `revision`.
- Server datasources and actions run in Node actions (`"use node"`).
- Development uses local Convex.
