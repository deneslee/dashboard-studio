# Contract: dashboard document

**Types (source of truth):** `packages/dashboard/src/document.ts`, `schema.ts`.

## Shape

```
DashboardRecord            (Convex row: id, workspaceId, revision, updatedAt, updatedBy)
└─ DashboardDocument       (schemaVersion, title, timeZone, timeRange, variables)
   └─ sections: SectionNode[]
      ├─ children: SectionNode[]     (tabs, collapsible: accepts 'sections')
      └─ items: GridItem[]           (grid: accepts 'widgets')
         └─ widget: WidgetInstance   (type, configVersion, config, queries, actions)
```

## Rules

- The document is the only source of truth. The editor (Zustand store) edits the document and nothing else.
- Every section and widget stores `type` (contribution key) and `configVersion`.
- Section nesting depth: 2 at most.
- Layout: store `lg` only. The app derives smaller breakpoints. Overrides per breakpoint come later.
- Maximum size: 1 MiB (Convex document limit).

## Config schemas and migrations

- Each type owns a `ConfigSchema`: a Zod 4 schema, a `version`, and `migrate()` when `version > 1`.
- On load: `migrate(storedVersion, config)` → `schema.parse()`. A failure makes an error tile, not a crash.
- The editor generates forms from the schema (`z.toJSONSchema`) and the `ui` hints in `.meta()`. A custom editor is optional and lazy.
- `DOCUMENT_SCHEMA_VERSION` covers the document shape itself. Its migrations live in `dashboard`.

## Persistence

- One Convex document per dashboard.
- **Optimistic concurrency:** a save sends the `revision` it started from. If the stored revision is newer, the save fails and the user reloads.
- No real-time co-editing in v1. Saved changes appear live to other users through Convex reactivity.
- Edit mode with explicit save. Undo and redo use patches in the editor store.
- Each save writes the old version to `dashboardHistory`.
- Convex validates the document envelope, versions, section depth, layout and JSON payload shape with `@studio/dashboard` before saving. Keep plugin config payloads intact, including those for unavailable plugins. On load, the app resolves each contribution's schema and isolates config errors per instance.
- A revision conflict returns the `stale-revision` error so the editor can preserve local edits and offer a reload.

## Export and import

- Export: the `DashboardDocument` as JSON. Import runs the same migrations and validation.
- This covers backups and offline needs in v1.
