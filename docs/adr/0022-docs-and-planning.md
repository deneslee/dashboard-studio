# ADR-0022: Docs and planning rules

- **Status:** accepted
- **Date:** 2026-11-29

## Decision

- Docs in the repo are the source of truth: product, architecture, contracts, CONTEXT.md, ADRs, milestones, AGENTS.md. Specs are also copied to the Claude Project.
- Milestones, not phases. Each milestone folder holds its tasks and research.
- The roadmap is generated (`pnpm roadmap`), never edited by hand.
- Planning files never explain the system. That goes in AGENTS.md or a skill.
- Short files, lists, no filler. Markdown only for now. Tickets later through `to-tickets`.

## Why

- Agents and people read the same files. Short files stay current.

## Rejected

- GitHub Projects now (maybe later).
