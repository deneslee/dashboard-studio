# Contract: interaction (variables, actions, communication)

**Types (source of truth):** `packages/dashboard/src/variables.ts`, `action.ts`, `packages/core/src/services.ts`, `events.ts`.

## Three channels only

| Channel | Shape | Use for |
|---|---|---|
| **Services** | Typed request/response, by id | Ask for something: `auth`, `notify`, `navigation`, `search` |
| **Events** | Typed fire-and-forget | Lifecycle and system facts: `plugin.failed`, `dashboard.saved` |
| **Variables** | Typed dashboard state | Filters, inputs, selections |

Plugins never import each other or reach into each other's state.

## Variables

- Defined in the document (`variables[]`), scoped to the dashboard or a section.
- Types: `string`, `number`, `boolean`, `date`, `timeRange`, `list`, `json`.
- **Writers:** input widgets (select, date range, text, form fields), widget selections, and the `setVariable` action.
- **Readers:** query specs and action params, through `${name}`.
- Dashboard-scope variables sync to the URL (`?var-<name>=`) by default.
- Widgets never send events to other widgets. Cross-filtering = one widget writes a variable, others read it.

## Actions

- `action` is an extension point. An action has a params schema, a `runtime` and a `minRole`.
- A widget instance holds `actions[]` bindings: a `trigger` and ordered `steps`.
- **Triggers:** `click`, `submit`, `widgetEvent` (declared in the widget meta), `variableChange`.
- **Step params** may hold `${variable}` and `${event.<field>}`.
- **Built-ins** (`core.actions`): `setVariable`, `refresh`, `navigate`, `openPanel`.
- **Write-back:** a server action calls a datasource mutation. Convex checks the role.
- **v1 limit:** ordered steps, no branching, no flow editor. A failed step stops the list and shows a message.

## Roles

| Role | Can |
|---|---|
| `viewer` | View dashboards, use inputs, run actions with `minRole: viewer` |
| `editor` | Also edit dashboards and connections |
| `owner` | Also manage members, plugins and workspace settings |
