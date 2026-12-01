---
id: T01
status: planned
depends: []
---

# Verify package tasks and boundaries

Wire package-local Vite+ into the first package that uses it. Keep Turbo as the root task runner. Declare cache inputs and generated outputs, and add lint, format, test and typecheck entry points where applicable. Enforce feature isolation in apps/web, including relative imports. Check the existing .github/workflows/check.yml still invokes pnpm check when changing root scripts.

## Verification

Run a package task cold, warm and after an input edit. Reproduce a failing cross-feature import, remove the fixture, and run the local workspace checks.

Include shared root configuration in cache inputs. Verify a warm build restores deleted generated outputs and inspect the hash after restoring edited inputs. Record Node, locked pnpm and Turbo versions with the results.

[Slice specification](../spec.md)
