---
id: T05
status: planned
depends: [T03, T04]
---

# Create and save a dashboard as a member

Implement workspace-scoped dashboard CRUD, server validation, revision checks and dashboardHistory. Connect the protected route to a saved empty dashboard. Own the dashboard and history table schemas and a local backend test harness for authorization and concurrent mutations.

## Verification

Test CRUD for editor/owner and viewer read access. Reject viewer writes, cross-workspace access, oversized records and stale saves. Race two saves at one revision and observe exactly one new revision and history entry.

Validate the document envelope, structural invariants, JSON payloads and available row size in Convex. A structurally valid saved document with an unavailable plugin must round-trip intact. Return a distinguishable stale-revision error on conflict. Test signed-out and nonmember query denial as well as mutation denial.

[Slice specification](../spec.md)
