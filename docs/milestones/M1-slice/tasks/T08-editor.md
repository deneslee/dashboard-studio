---
id: T08
status: planned
depends: [T05, T07]
---

# Edit and persist the chart dashboard

Compose core.nav and core.sections through the registry. In edit mode add header/grid sections and chart instances, generate forms from versioned Zod schemas and apply field edits. Keep the document as the single source for the controlled grid and undo/redo.

## Verification

Add, configure, move, resize and remove a chart. Undo and redo each edit; a passive breakpoint change creates no history entry. Save and reload, verifying saved lg positions, chart config and displayed data. Run conformance checks on both built-ins. Reload both header and grid sections. On a stale save, preserve local edits, show the conflict and offer an explicit reload. Verify viewers see the dashboard without edit controls.

Commit all displaced items in one undo step. Load a stored document with one invalid widget config and verify a localized error alongside a working chart. Check that the narrow viewport is view-only.

[Slice specification](../spec.md)
