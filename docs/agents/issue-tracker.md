# Milestone Markdown tracker

1. Find the milestone in the [generated roadmap](../roadmap.md). Work in its directory under `docs/milestones/`.
2. Record settled scope and milestone acceptance in `milestone.md`. Preserve its `id`, `title`, `rank`, `status` and `depends` frontmatter. Put an implementation spec in sibling `spec.md`.
3. Use `research/<topic>.md` for evidence, dated external claims, rejected options and remaining uncertainty. A source comparison and a local test result should be distinguishable.
4. Write one independently verifiable task per `tasks/TNN-<slug>.md`. Use frontmatter `id`, `status` (planned, active, done) and `depends` (task IDs in this milestone). Include scope, acceptance and how to verify it. Choose a planned task whose dependencies are done. On completion, record verification and update its status.
5. To transfer an unfinished decision or build, direct the handoff skill to `docs/handoffs/YYYY-MM-DD-<topic>.md`. Link the spec, tasks and evidence. State the next action and observable stopping point. Keep imported source briefs in their original location.
6. For independent review, give the reviewer the handoff and checkout. Ask them to test the claims against the owning files and identify omissions, contradictory requirements and dependency gaps. Apply accepted findings to the owning artifact.

Run `pnpm roadmap` after changing milestone metadata.
