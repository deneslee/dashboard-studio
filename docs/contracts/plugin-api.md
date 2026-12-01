# Contract: plugin API

**Types (source of truth):** `packages/core/src/*`, `packages/sdk/src/*`.

## Plugin = package + manifest + loaders

- A plugin is one package in `plugins/<name>`. Its default export is a `PluginModule` made with `definePlugin()`.
- `manifest` is static. The app reads it from the plugin entry point before loading contribution implementations. Keep it serializable (only `Label` functions are allowed), so a sandbox can read it later.
- `contributions` has one lazy loader per contribution in `manifest.contributes`. One plugin can contribute to many extension points.
- A contribution's global key is `<pluginId>/<contributionId>`, for example `echarts/line`.

## Extension points

- `core` knows no extension points. `dashboard`, `shell` and `sdk` add them to `ExtensionPoints` with declaration merging.
- Each extension point has a `meta` (static) and an `impl` (lazy) type.
- The v1 list is in [architecture](../architecture.md#extension-points-v1). A new extension point needs an ADR.

## Lifecycle

1. **Register.** `apps/web` passes all plugin modules to `PluginRegistry.register()`.
2. **Validate.** The registry checks the manifest, unique ids, the `sdk` range and `dependsOn`. A failure marks only that plugin `failed`.
3. **Sort.** It sorts plugins by `dependsOn`. A cycle fails all plugins in it.
4. **Activate.** On an activation event, it calls `activate(host)` once, after all dependencies are active. Errors → `failed`, event `plugin.failed`.
5. **Load.** `ContributionRecord.load()` loads the chunk, with retries.
6. **Instance.** Widgets: `mount(el, ctx)` → `update(ctx)` … → `unmount()`.
7. **Deactivate.** `deactivate()`, then the host disposes `host.subscriptions`.

## Activation events

| Event | When |
|---|---|
| `onStartup` | App start. Use it only when the plugin must run early. |
| `on<Point>:<id>` | First use of that contribution, for example `onWidget:line`. |
| `onRoute:<path>` | The user opens a route. |
| `onService:<id>` | First request for a service the plugin provides. |

## Host API

`activate(host: HostContext)` receives:

- `services`: typed request/response (`get`, `require`, `provide`).
- `events`: typed fire-and-forget (`emit`, `on`).
- `log`: scoped logger.
- `subscriptions`: disposed on deactivate.

A plugin has no other way to reach the host or other plugins.

## Failure isolation

- The registry never throws because of a plugin.
- A failed plugin shows an error badge in Settings → Plugins. Its contributions do not show.
- Each widget instance has its own error boundary. A failed widget shows an error tile.
- A failed dependency fails its dependents with `missing-dependency`.

## Trust (v1)

- First-party, built with the app, trusted, in-process.
- `permissions` are declared, not enforced. A later sandbox (iframe or worker) enforces them without contract changes.
- `optional: true` plugins can be turned off per workspace. Built-ins cannot.

## Versioning

- `manifest.version`: plugin semver.
- `manifest.sdk`: semver range of `@studio/sdk`. An incompatible range fails the plugin with `sdk-incompatible`.
- Service ids are stable. A breaking change gets a new id (`search.v2`).

## Localized labels

Each plugin owns its namespaced locale files. The shared Paraglide project compiles them with app and shell messages. Resolve callable manifest labels in the active locale. Reject duplicate message IDs during generation. [M1 UI research](../milestones/M1-slice/research/ui-foundation.md)

## Conformance

Every plugin runs `testPlugin()` from `@studio/sdk/testing`, plus `testWidget()` / `testDatasource()` for its contributions.
