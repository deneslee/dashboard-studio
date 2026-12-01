---
id: M1
title: Vertical slice
rank: 1
status: planned
depends: []
---

# M1: Vertical slice

**Goal:** Prove the plugin contract end to end with one thin path.

Build from the [slice specification and ordered tasks](spec.md).

## Scope

- Workspace tooling: `vp` in packages, lint rule for app features, CI on `pnpm check`.
- `core` runtime: registry, lifecycle, services, events (with unit tests).
- `sdk`: `defineReactWidget`, conformance kit.
- Token pipeline: DTCG source (minimal set), codegen to CSS variables, TS types and Mantine theme.
- Paraglide set-up, and the plugin message approach.
- Basic shell: topnav, sidebar (expanded and hidden only), routes.
- Convex: schema, Convex Auth v2, dashboard CRUD with revision check and history.
- Dashboard editor: edit mode, grid and header sections, add, move, resize, remove widgets, save, undo.
- Generated config forms from Zod schemas.
- Plugins: `echarts` (line widget, chart theme), `data.static` (JSON and CSV), built-ins `core.sections`, `core.nav`.
- One Playwright test: sign in → create dashboard → add line chart with static data → save → reload.

## Done when

- The Playwright test passes.
- `pnpm check` passes in CI.
- Every plugin passes the conformance kit.
- No raw style values outside `packages/ui`.

## Research

- [Convex Auth v2 and TanStack Start SPA routing](research/auth-and-spa.md)
- [DTCG Resolver, plugin messages and controlled grid layouts](research/ui-foundation.md)
- [Package-local Vite+ and Turbo caching](research/toolchain.md)
- [Contract coverage and the seven folder-structure decisions](research/contract-audit.md)
