# ADR-0010: Variables and actions

- **Status:** accepted
- **Date:** 2026-11-29

## Decision

- Variables are the only dashboard state channel. Inputs and selections write them. Queries and actions read them with `${name}`. Dashboard variables sync to the URL.
- `action` is an extension point: params schema, runtime, `minRole`, `run()`.
- Triggers: click, submit, widget event, variable change.
- Built-ins: `setVariable`, `refresh`, `navigate`, `openPanel`.
- v1: ordered steps, no branching.

## Why

- One model covers filters, inputs and cross-filtering.

## Consequences

- Inputs are normal widget contributions. There is no separate input extension point.

## Rejected

- Widget-to-widget events.
- A flow editor in v1.
