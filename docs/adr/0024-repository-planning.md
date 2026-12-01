# ADR-0024: Repository planning and portable handoffs

- **Status:** accepted
- **Date:** 2026-12-01
- **Supersedes:** [ADR-0022](0022-docs-and-planning.md)

Dashboard Studio keeps the glossary, decisions, research, specs and milestone tasks in this repository. A branch and its files carry the same decisions between tools. Copies in Claude Projects or Google Drive are optional transfers. Use the root glossary and canonical agent instructions from both coding environments.

Use upstream Matt Pocock skills with the [milestone tracker conventions](../agents/issue-tracker.md). Use the existing handoff skill with an explicit repository destination for cross-session work. Keep the generated roadmap and historical ADRs. A separate engineering-home holds reusable knowledge across projects.

This keeps a planning decision and the code it governs reviewable in one change. Defer GitHub Issues/Projects, OpenSpec, factory automation and further skill forks until a concrete need appears.
