# ADR-0017: DTCG tokens, codegen, Material 3 semantic names

- **Status:** accepted
- **Date:** 2026-11-29

## Decision

- Source: DTCG 2025.10 `*.tokens.json`. Modes through the DTCG Resolver module.
- Codegen: Terrazzo first, Style Dictionary as fallback. Outputs CSS variables, TS types and the Mantine theme.
- Three layers: primitive → semantic → component. App and plugin code use semantic tokens only.
- Semantic color names follow Material 3 roles. Primitive scales have 10 steps for Mantine.
- Runtime switches use data attributes. A lint rule blocks raw values outside `ui`.

## Why

- The old tokens were partly random. A standard source and generated outputs keep them consistent.

## Consequences

- The token pipeline is part of M1.

## Rejected

- Hand-written TS tokens (old repo).
