# ADR-0014: Package set, placement rule, boundary enforcement

- **Status:** accepted
- **Date:** 2026-11-29

## Decision

- Packages: `core`, `dashboard`, `sdk`, `ui`, `shell`, `convex`. App: `apps/web`. Plugins: `plugins/*`. Scope: `@studio/*`.
- Starter = `core` + `ui` + `shell` + `convex` (auth).
- Placement: plugins or Convex need it → package. Only the product UI needs it → app feature.
- Plugins import only `@studio/sdk` and `@studio/ui`.
- Enforcement: pnpm isolation, package `exports`, `turbo boundaries` with tags, one lint rule in `apps/web`. No dependency-cruiser for now.

## Why

- The tooling already enforces most rules. Fewer tools to keep.

## Consequences

- `turbo boundaries` is experimental. Its tag rules are transitive, so plugins use a deny list.
- Fallback: dependency-cruiser.

## Rejected

- dependency-cruiser from day 1.
- `kernel` as the runtime name.
