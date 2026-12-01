---
id: T09
status: planned
depends: [T08]
---

# Prove the slice from sign-in through reload

Set up Playwright and connect the local fixture, app and backend for the milestone scenario. Keep test data isolated on repeat runs and use user-visible behavior for assertions.

## Verification

Run sign-in → create dashboard → add line chart with static data → save → reload. Assert data and placement survive. Run pnpm check, plugin conformance and semantic-token lint. Record commands and outcomes in this task.

Reuse the seeded editor for the save scenario and viewer for a read-only reload. When closing the product milestone, retain its existing CI criterion. Remote CI confirmation was waived for this planning change.

[Slice specification](../spec.md)
