# Contract: data

**Types (source of truth):** `packages/dashboard/src/data.ts`, `datasource.ts`.

## Flow

```
Datasource (plugin) ──run(spec, ctx)──▶ DataFrame[] ──▶ host cache ──▶ WidgetContext.data[refId]
```

- Widgets never fetch data. They read frames from `WidgetContext.data`.
- Exception: self-contained widgets (search box, chat) use host **services**, never raw `fetch`.

## DataFrame

- Columnar: `fields[]`, each with `name`, `type`, `values`. Every field has `length` values.
- Field types: `time` (epoch ms), `number`, `string`, `boolean`, `json`. Missing value: `null`.
- Ported from mantine-dashboard-builder.

## Queries

- A widget has `queries[]`, each with a `refId`, a `datasource` and a `spec`.
- `datasource` is a built-in key (`data.static/static`) or a connection id (`conn_…`).
- Strings in `spec` may hold `${variable}`. The host fills them before `run()`.

## Runtime

| `runtime` | Runs in | Secrets | Use for |
|---|---|---|---|
| `browser` | The client | None | Static data, public APIs |
| `server` | Convex Node action | Server only, encrypted, per workspace | Databases, private APIs, R |

- The client never receives secrets.
- Cloud Convex cannot reach databases on a local network. Local Convex can. A relay plugin can come later.

## Caching

- TanStack Query caches query results.
- Cache key: datasource key + connection revision + filled spec + used variables + time range (time-aware only).
- A changed variable re-runs only the queries that use it.

## Write-back

- A server datasource may declare `mutations`. Each mutation has a params schema and a `minRole`.
- Mutations run only through actions (see [interaction](interaction.md)). The server checks the role.
