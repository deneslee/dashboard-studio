# Architecture

Source of truth for module boundaries, dependencies and constraints. Decisions and their reasons are in [`adr/`](adr/). Contracts are in [`contracts/`](contracts/).

## Style

- **Microkernel.** A small runtime (`core`) loads plugins. Plugins add all features through **extension points**.
- **Core-mediated communication.** Plugins never import each other. They use services, events and variables (see [interaction](contracts/interaction.md)).
- **Document-first.** A dashboard is one versioned JSON document. The editor edits the document. Nothing else is a source of truth.
- **Stack-agnostic runtime, React UI.** `core` and `dashboard` are pure TypeScript. All UI is React in v1. Widgets use an imperative `mount / update / unmount` contract, so any library can render them.

## Module map

| Module | Tag | Contents | Framework | Depends on |
|---|---|---|---|---|
| `packages/core` | `core` | Plugin runtime: registry, manifest, lifecycle, services, events, disposables | Pure TS | — |
| `packages/dashboard` | `domain` | Domain model: document, sections, widgets, frames, queries, variables, actions, roles, migrations | Pure TS | `core` |
| `packages/ui` | `ui` | Generated tokens, Mantine theme, UI primitives | React | — |
| `packages/shell` | `shell` | App frame: topnav, sidebar, contextbar, Spotlight, slots, shell state reducer | React | `core`, `ui` |
| `packages/sdk` | `sdk` | The **only** API for plugins: re-exported contracts, `definePlugin`, `defineReactWidget`, section and chart-theme contracts, conformance test kit | TS + React | `core`, `dashboard`, `shell`, `ui` |
| `packages/convex` | `backend` | Convex schema, functions, components (auth, search, RAG), server runtime for datasources and actions | Convex | `dashboard` |
| `apps/web` | `app` | Composition root, routes, product features (dashboard editor, grid, data pages) | TanStack Start (SPA) | all |
| `plugins/*` | `plugin` | One package per plugin | — | `sdk`, `ui` |

**Starter** = `core` + `ui` + `shell` + `convex` (auth part). It contains no dashboard code, so it can start other apps.

## Dependency graph

```mermaid
graph LR
  core --> dashboard
  core --> shell
  ui --> shell
  dashboard --> sdk
  shell --> sdk
  ui --> sdk
  sdk --> plugins
  ui --> plugins
  dashboard --> convex
  sdk --> web[apps/web]
  convex --> web
  plugins --> web
```

An arrow means "is used by".

## Placement rule

- Plugins or Convex need it → it goes in a **package**.
- Only the product UI needs it → it goes in an **app feature** (`apps/web/src/features/*`).
- Only one plugin needs it → it stays in that plugin.

Use relative imports within packages and published exports between packages. Start with flat files and group related files when an implementation needs them. Use kebab-case for new source files and PascalCase for React component exports, preserving filenames required by Convex, routing and code generation.

Routes compose product features. Keep package commands with their package and the feature-import lint rule in `apps/web`. Keep the SDK root and `@studio/sdk/testing` as its public entry points. Decide where to package plugin-owned Convex components with the first server datasource in M4. [Folder-structure decisions](milestones/M1-slice/research/contract-audit.md)

## Boundary rules

1. Dependencies follow the graph above. No cycles.
2. A plugin depends only on `@studio/sdk`, `@studio/ui` and third-party libraries.
3. A plugin never depends on another plugin. Shared contracts between plugins go in `sdk`.
4. Packages expose only their `exports` entries. No deep imports.
5. `core` and `dashboard` never import React, Mantine or Convex, and never call browser APIs. DOM types (for example `HTMLElement` in the widget contract) are allowed.
6. Features in `apps/web` do not import each other. Shared app code goes in `apps/web/src/lib`.
7. A new extension point needs an ADR.

**Enforcement (`pnpm boundaries`, in CI):**

- Rule 2: a plugin declares only `@studio/sdk` and `@studio/ui`. `turbo boundaries` fails on an import of an undeclared package, and pnpm's isolated `node_modules` makes it fail at build time too.
- Rules 1 and 3: tags in `turbo.json`. Tag rules apply to **transitive** dependencies, so plugins use a deny list (`plugin`, `backend`, `app`), and the other tags use allow lists.
- Rule 4: package `exports`.
- Rule 6: one `no-restricted-imports` lint rule in `apps/web` (M1).
- Fallback, if `turbo boundaries` (experimental) breaks: dependency-cruiser.

## Extension points (v1)

| Id | Owner package | Purpose |
|---|---|---|
| `widget` | `dashboard` | Visual and input widgets |
| `datasource` | `dashboard` | Query and mutate data |
| `action` | `dashboard` | Things users can run |
| `section` | `sdk` | Layout sections (header, grid, tabs, collapsible) |
| `chartTheme` | `sdk` | Map tokens to a chart library theme |
| `backend` | `sdk` | Declare a Convex component the plugin needs (build-time) |
| `shell.nav` | `shell` | Nav tree nodes |
| `shell.contextPanel` | `shell` | Context bar tabs |
| `shell.spotlight` | `shell` | Commands and search providers |
| `shell.headerAction` | `shell` | Actions in page and dashboard headers and widget menus |
| `shell.topnav` | `shell` | Items in the top bar slot |
| `settings.page` | `shell` | Settings pages |

## Runtime flow

1. `apps/web` registers the plugin modules (build-time list).
2. `core` reads all manifests, validates them and sorts dependencies.
3. `core` runs `onStartup` plugins. Other plugins activate on their activation events.
4. A dashboard route loads the document. `dashboard` migrates old configs.
5. For each widget, the app loads the widget chunk and the data in parallel. Queries run in the browser or in Convex, by datasource `runtime`.
6. Widgets read frames and variables. Inputs and selections write variables. Changed variables re-run the queries that use them.
7. Actions run through the host. Server actions and mutations check the user's role in Convex.

## Constraints

- Plugins are first-party, built with the app, trusted and run in the same process. The manifest is ready for a sandbox later.
- Convex is the only store. Plugin backend parts are Convex components, wired at build time.
- Secrets stay on the server. The client never receives them.
- One Convex document per dashboard. Maximum size is 1 MiB.
- Section nesting depth is 2 at most.
- TanStack Start runs in SPA mode (no SSR).
- All UI strings go through Paraglide.
- App and plugin code use semantic tokens only.

## Tech stack

| Area | Choice |
|---|---|
| Package manager | pnpm (workspaces, catalogs) |
| Task runner | Turborepo |
| Dev, build, test, lint inside packages | Vite+ (`vp`) as a dev dependency |
| App framework | TanStack Start (SPA mode), TanStack Router, TanStack Query |
| UI | Mantine, Motion |
| Grid | react-grid-layout |
| State | Zustand (editor and shell stores) |
| Charts | ECharts (default plugin), Recharts (optional plugin) |
| Schemas | Zod 4 |
| Backend | Convex, Convex Auth v2, Convex search, `@convex-dev/rag` |
| Tokens | DTCG 2025.10 source, Terrazzo (or Style Dictionary) codegen |
| i18n | Paraglide JS |
| Tests | Vitest (through `vp`), Playwright |
| Upkeep | taze, react-doctor |
