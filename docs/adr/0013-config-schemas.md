# ADR-0013: Zod 4 schemas, generated forms, migrations

- **Status:** accepted
- **Date:** 2026-11-29

## Decision

- Each widget, section, datasource and action type has a Zod 4 schema with `.meta()` UI hints and a `version`.
- Forms are generated through `z.toJSONSchema`. Custom editors are optional and lazy.
- `migrate(fromVersion, config)` is required when `version > 1`.

## Why

- Generated forms remove most editor code. Migrations keep old documents working.

## Consequences

- The JSON-only fallback of the old repo is removed.

## Rejected

- Hand-written editors for every type.
