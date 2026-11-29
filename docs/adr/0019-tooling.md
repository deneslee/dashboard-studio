# ADR-0019: Monorepo tooling

- **Status:** accepted
- **Date:** 2026-11-29

## Decision

- pnpm workspaces and catalogs. Never `npx`: use `pnpm dlx` or `pnpm exec`.
- Turborepo from day 1.
- Vite+ (`vp`) as a dev dependency for dev, build, test and lint inside packages. It is not the main toolchain.
- `taze` for upgrades. `react-doctor` as a check script. Storybook in M2.

## Why

- About 10 packages from the start. Turborepo caching pays off early.

## Consequences

- `vp` is added in M1 with the first package that needs it.

## Rejected

- pnpm only.
- Vite+ as the main toolchain.
