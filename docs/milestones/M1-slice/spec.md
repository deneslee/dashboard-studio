# M1 implementation specification

An editor signs in, creates a dashboard, places a line chart in a grid, configures it with static data and explicitly saves it. Opening the saved URL restores the chart, data and placement. A viewer can open the same dashboard. Convex enforces membership and rejects unauthorized writes.

The [milestone](milestone.md) owns scope and completion criteria. The [contract audit](research/contract-audit.md) maps current types to implementation gaps. See the [auth and SPA](research/auth-and-spa.md), [UI](research/ui-foundation.md) and [toolchain](research/toolchain.md) findings before wiring dependencies.

| ID | Task | Requires |
|---|---|---|
| T01 | [Verify package tasks and boundaries](tasks/T01-toolchain.md) | — |
| T02 | [Load a contribution through the registry](tasks/T02-registry.md) | T01 |
| T03 | [Validate and migrate a dashboard document](tasks/T03-document.md) | T01 |
| T04 | [Sign in and open a protected route](tasks/T04-auth-shell.md) | T06 |
| T05 | [Create and save a dashboard as a member](tasks/T05-persistence.md) | T03, T04 |
| T06 | [Provide semantic tokens and shared plugin messages](tasks/T06-tokens-messages.md) | T01 |
| T07 | [Render a static line chart through plugin contracts](tasks/T07-plugin-data-chart.md) | T02, T06 |
| T08 | [Edit and persist the chart dashboard](tasks/T08-editor.md) | T05, T07 |
| T09 | [Prove the slice from sign-in through reload](tasks/T09-vertical-slice.md) | T08 |

## Failure paths

- A rejected save leaves the old revision and its history intact. An editor with stale data can reload the current document.
- A failed plugin or invalid widget displays a localized error at the affected boundary. Other widgets remain usable.
- Changing viewport size preserves stored layout. Only committed edit operations change the document.
- A signed-out user or nonmember cannot retrieve dashboard data. A viewer cannot bypass the UI to perform a write.

Full shell customization belongs to M2, variables and actions to M3, server datasources to M4, and search/AI to M5.
