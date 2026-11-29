# ADR-0011: Three communication channels

- **Status:** accepted
- **Date:** 2026-11-29

## Decision

- Services (typed request/response), events (typed fire-and-forget), variables (dashboard state).
- Plugins never import each other.
- Contracts shared between plugins go in `sdk`.

## Why

- Core-mediated communication keeps plugins replaceable.

## Consequences

- Service ids are stable. A breaking change gets a new id.

## Rejected

- Direct plugin imports.
- One untyped event bus for everything.
