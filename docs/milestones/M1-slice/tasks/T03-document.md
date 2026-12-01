---
id: T03
status: planned
depends: [T01]
---

# Validate and migrate a dashboard document

Implement the dashboard document boundary used on load and save. Retain the stored lg rectangle and configVersion on each instance. Apply document and contribution migrations at the appropriate boundary. Accept a caller-supplied contribution schema lookup so domain fixtures can run independently of the registry implementation.

## Verification

Use fixtures for current and older documents, malformed input, excess nesting, unsupported versions and an invalid widget config. Assert the invalid instance is identifiable and valid sibling configs survive migration.

[Slice specification](../spec.md)
