---
id: M2
title: Full shell and page chrome
rank: 2
status: planned
depends: [M1]
---

# M2: Full shell and page chrome

**Goal:** Finish the shell and settle the page chrome.

## Scope

- All sidebar and context bar settings (compact, overlay, reveal on hover, resize), mobile drawers.
- Decide breadcrumbs and page header placement (ADR-0016) with a prototype of both options.
- Spotlight: nav tree, commands, search providers.
- Context bar tabs: Help and Context panels.
- Storybook for `ui` and `shell`.

## Done when

- The shell reducer has full unit tests.
- ADR-0016 is accepted.

## Research

- Prototype: breadcrumbs in topnav vs a second top bar.
