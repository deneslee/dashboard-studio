# ADR-0016: Navigation and page structure

- **Status:** open
- **Date:** 2026-11-29

## Decision

- Decided: the sidebar holds areas (Dashboards, Data, Settings, plugin areas) and their nested items. Page tabs are child routes. Spotlight searches the nav tree, commands and search providers.
- Open: where breadcrumbs and the page header go. Options: (a) breadcrumbs in the topnav, (b) a second top bar below the topnav with breadcrumbs.
- Open: what the global megamenu does. v1 has only the `shell.topnav` slot.

## Why

- The owner has not decided the page chrome yet.

## Consequences

- M2 decides this with a prototype of both options (`prototype` skill).
