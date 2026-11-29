# ADR-0004: Plugins: first-party, build-time, trusted, lazy

- **Status:** accepted
- **Date:** 2026-11-29

## Decision

- All plugins are in `plugins/`, known at build time, trusted and in-process.
- Each plugin has a static manifest and lazy contribution loaders.
- `permissions` are declared, not enforced.

## Why

- Runtime install needs a sandbox, enforced permissions and a registry. That is much more work.

## Consequences

- The manifest shape is the same a sandboxed plugin would use, so a sandbox can come later without contract changes.

## Rejected

- Runtime third-party plugins in iframes or workers.
