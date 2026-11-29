# ADR-0001: New repo, port the good parts

- **Status:** accepted
- **Date:** 2026-11-29

## Decision

- Start a new repo, `deneslee/dashboard-studio`.
- Port concepts and code from `mantine-dashboard-builder` where they fit the new boundaries: `DataFrame`, the datasource contract, Zod option schemas, lazy widget chunks, the shell behaviour.
- Do not port its folder structure, its tokens or its open restructure ADRs.

## Why

- The old repo had unclear boundaries, and its restructure ADRs stayed undecided.
- A clean base is also a reusable starter.

## Consequences

- Old ADRs 0003, 0004, 0006, 0007 and 0017 are settled here (0014, 0005, 0012, 0008).

## Rejected

- Restructure the old repo in place.
- Grow from the `home` starter.
