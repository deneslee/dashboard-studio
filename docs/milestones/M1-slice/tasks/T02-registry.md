---
id: T02
status: planned
depends: [T01]
---

# Load a contribution through the registry

Implement the core registry, services, events, subscriptions and lifecycle behind the public types. Register a minimal test plugin, activate dependencies in order and expose its lazy contribution.

## Verification

Unit-test concurrent first use, cycles, incompatible SDK, failed dependencies, retry and disposal. A healthy plugin still loads after another plugin fails.

[Slice specification](../spec.md)
