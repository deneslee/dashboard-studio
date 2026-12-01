# Glossary

Use these words in code, docs and talk. Do not use the words in _Avoid_.

| Term | Meaning | Avoid |
|---|---|---|
| **Workspace** | The space that holds users, dashboards and connections. One in v1. | org, tenant, team |
| **Member** | A user in a workspace, with a **role** (`owner`, `editor`, `viewer`). | |
| **Dashboard** | One data app page, stored as a **document**. | board, report |
| **Document** | The versioned JSON of a dashboard (`DashboardDocument`). | layout, config |
| **Section** | A node of the document tree: header, grid, tabs, collapsible. | panel, container |
| **Grid** | A section that holds widgets with a react-grid-layout layout. | |
| **Widget** | A contributed type that renders in a grid cell. Includes inputs. | panel, tile, card |
| **Widget instance** | One placed widget in a document. | |
| **Input** | A widget that writes variables (select, date range, form field). | control, filter widget |
| **Datasource** | A contributed type that runs queries and returns frames. | provider, connector |
| **Connection** | A configured datasource instance with settings and server-side secrets. | integration |
| **Query** | A `refId`, a datasource and a `spec` in a widget instance. | request |
| **Frame** | A `DataFrame`: columnar data with typed fields. | dataset, table |
| **Variable** | Typed dashboard state, read with `${name}`. | param, filter |
| **Action** | A contributed operation a user runs through a trigger. | command (that is Spotlight), handler |
| **Action binding** | A trigger plus ordered steps on a widget instance. | |
| **Trigger** | What starts an action binding: click, submit, widget event, variable change. | |
| **Plugin** | A package with a manifest and contribution loaders. | extension, module, addon |
| **Manifest** | The static, serializable part of a plugin. | |
| **Extension point** | A named place plugins contribute to (`widget`, `shell.nav`, …). | slot (only for UI regions), hook |
| **Contribution** | One item a plugin adds to an extension point. Key: `<pluginId>/<id>`. | |
| **Activation event** | What makes the runtime call a plugin's `activate`. | |
| **Service** | A typed request/response API registered by id. | |
| **Event** | A typed fire-and-forget message on the event bus. | |
| **Host** | What the runtime gives a plugin (`HostContext`). | |
| **Runtime** (of a datasource or action) | Where it runs: `browser` or `server`. | |
| **Shell** | The app frame: topnav, sidebar, context bar, Spotlight. | layout, chrome |
| **Context bar** | The right bar with tabs (Help, Context, Chat). | aside, right sidebar, inspector |
| **Spotlight** | The search and command menu in the topnav. | command palette |
| **Starter** | `core` + `ui` + `shell` + `convex` (auth): the reusable base. | template, boilerplate |
| **Semantic token** | A role-based design token (`color.surface`). The only tokens app code uses. | |
