# M1 contract and folder structure audit

The original seven questions are in section 4 of the recovered research. The file is the original blob from bundle commit `c3e21446eae380d1517e8c41135f464762088621`, which is available in the local Dashboard Studio bundle. Its recommendations describe options for the current skeleton. [Recovered research](folder-structure.md)

## M1 folder structure

| Question | Disposition |
|---|---|
| D1. Package-internal aliases | Keep current relative imports within a package. Enforce feature boundaries with lint that covers relative paths and any aliases introduced later. Revisit `#/` when an actual use warrants checking all resolvers. |
| D2. React filename casing | Use kebab-case for new source files, with Convex, TanStack route and generated filename exceptions. Keep exported React components in PascalCase. |
| D3. Lint configuration | Use package-owned `vp` scripts with the app feature rule in the app. Share configuration when a second package needs the same rule. |
| D4. Plugin backend component packaging | Defer local vs packaged placement to the first server datasource in M4. M1 uses the existing Convex package for app auth and dashboard persistence. |
| D5. Feature placement | Compose product UI from thin routes and `apps/web/src/features`. Put app-only code shared by features in `src/lib`. |
| D6. Public exports | Keep package root exports and the existing `@studio/sdk/testing` seam. Keep SDK type re-exports unless a concrete consumer needs an environment split. Expose generated Convex client bindings and token CSS through explicit subpaths when consumers exist. |
| D7. Boundary enforcement | Keep pnpm, explicit exports and Turbo for cross-package enforcement. Use lint for the app's in-package feature rule. Revisit fallback tooling only if Turbo checks cannot enforce repo boundaries. |

Keep the current flat package sources where a concept still fits one module. Add concept folders when runtime, UI or tests make a group of files change together. Keep public entry points stable. The present dependency manifests match the architecture's package list and plugin import restrictions. Turbo's plugin tag deny list is transitive, so a direct plugin import restriction also depends on package declarations and review. [Package decision](../../../adr/0014-packages-and-boundaries.md) · [Architecture](../../../architecture.md)

## Contracts against the skeleton

| Contract | Findings and implementation follow-through |
|---|---|
| [Plugin API](../../../contracts/plugin-api.md) | Manifest, module, registry and host types exist. Implement the runtime behind those interfaces, including failure isolation, dependency cycles, concurrent first activation and disposal. SDK React/conformance helpers are declarations. Plugin loaders are placeholders. |
| [Dashboard document](../../../contracts/document.md) | Document, section and widget types store versions and the `lg` rectangle. `overrides` is reserved for later breakpoint overrides. M1 needs runtime JSON validation, supported depth and config migrations, an isolated error state, and revisioned persistence. |
| [Data](../../../contracts/data.md) | `DataFrame`, `Query` and `DatasourceImpl` match the browser static path. Runtime checks must enforce frame length and types. The server connection/settings and secret handoff needs a concrete runtime interface in M4. |
| [Interaction](../../../contracts/interaction.md) | Types cover services/events and the declared variable, role and action shapes. M1 needs services/events and backend role enforcement. Variable URL sync and action execution remain M3. The web plugin list's reference to `core.actions` in M1 conflicts with that milestone split. |
| [Shell](../../../contracts/shell.md) | State, service and extension point types exist. The width ranges for sidebar and context bar have distinct constants. M1 needs basic topnav and sidebar visibility. The full reducer, settings and page chrome stay in M2. |
| [Design tokens](../../../contracts/design-tokens.md) | The semantic token union exists. DTCG sources, generated outputs, Mantine theme, mode handling and raw-value enforcement are M1 deliverables. |
| [Backend](../../../contracts/backend.md) | The Convex package is a placeholder. M1 needs authenticated membership, dashboard CRUD, validation, atomic revision checks and history. Connection secrets, write-back and choice of first database belong to M4. |

## Product and milestone coverage

- The product's v1 role, mobile view, document ownership and plugin rules align with the contracts. Expansion from the M1 browser datasource to server datasources and write-back is sequenced through M3 and M4. [Product](../../../product.md)
- M2 and M3 follow M1. M2 confirms page chrome and tests the shell reducer. M3 proves filtering in both directions. [M2](../../M2-shell/milestone.md) · [M3](../../M3-interaction/milestone.md)
- M4 follows M3 and proves write-back plus viewer denial. M5 follows M2 and M4 and proves content search and answers with sources. [M4](../../M4-server-data/milestone.md) · [M5](../../M5-search-ai/milestone.md)
