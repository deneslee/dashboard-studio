# Contract: shell

**Types (source of truth):** `packages/shell/src/contracts.ts`, `state.ts`.

The shell is part of the starter. It has no dashboard code.

## Regions

```
┌ topnav: burger · logo · Spotlight · [shell.topnav slot] · theme switcher · user menu ┐
├ (open: breadcrumbs, here or in a second top bar — ADR-0016)                          ┤
├ sidebar ─┬──────────────── main (route) ─────────────────────┬─ contextbar ─────────┤
│ areas    │ (open: page header — ADR-0016)                    │ tabs: Help, Context, │
│ nested   │ page content, page tabs = child routes            │ Chat, …              │
│ items    │                                                   │                      │
│ footer:  │                                                   │                      │
│ settings │                                                   │                      │
└──────────┴───────────────────────────────────────────────────┴──────────────────────┘
```

## Sidebar

| Setting | Values | Rule |
|---|---|---|
| `size` | `expanded`, `compact` (icons), `hidden` | Burger toggles it |
| `placement` | `docked` (content moves), `overlay` (over content) | |
| `revealOnHover` | on, off | Only for `compact` or `hidden`. Hidden: hover on the burger opens it. Compact: hover on the bar expands it |
| `width` | 200–420 px | Only for `expanded`. Drag to resize |

- The sidebar footer holds these settings.
- On small screens both bars are overlay drawers.

## Context bar

- Uses the sidebar's `size` and `placement` values. Width is 280–640 px, with a default of 360 px. Hover reveal is a sidebar setting.
- v1 shows **tabs**. A later setting can switch to header dropdowns.
- Plugins add tabs through `shell.contextPanel`. `when` filters them by route.

## Navigation

- **Sidebar:** top-level areas (Dashboards, Data, Settings, plugin areas) and their nested items. Plugins add nodes through `shell.nav` (`parent` makes nesting).
- **Page tabs:** child routes, so each tab has a URL.
- **Breadcrumbs and page header:** placement is open (ADR-0016). Options: breadcrumbs in the topnav, or a second top bar below it.
- **Megamenu:** content is open (ADR-0016). v1 has only the `shell.topnav` slot.
- **Spotlight:** searches the nav tree, `shell.spotlight` commands and search providers.

## State

- A pure reducer (`ShellReducer`) holds the logic. A Zustand store wraps it.
- Saved per user: localStorage in v1, Convex user settings later.

## Starter services

`auth`, `notify`, `navigation` (types in `contracts.ts`).
