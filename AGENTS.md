# AGENTS.md

Rules for every agent and person who works in this repo.

## Read first

1. `GLOSSARY.md`: use its terms.
2. `docs/architecture.md`: module map, boundaries, constraints.
3. The contract for the area you change, in `docs/contracts/`.
4. The current milestone in `docs/milestones/`.

## Commands

| Command | Does |
|---|---|
| `pnpm install` | Install |
| `pnpm typecheck` | Type-check all packages (Turborepo) |
| `pnpm boundaries` | Check package boundaries (`turbo boundaries`) |
| `pnpm check` | Both. Run it before every push |
| `pnpm roadmap` | Generate `docs/roadmap.md` from milestone files |
| `pnpm deps` | Check upgrades (taze) |

Never use `npx`. Use `pnpm dlx` or `pnpm exec`.

## Boundaries

- Plugins depend only on `@studio/sdk`, `@studio/ui` and third-party libraries. Never on another plugin.
- `core` and `dashboard` stay pure TS: no React, Mantine or Convex, no browser API calls.
- No deep imports. Use package `exports`.
- Features in `apps/web` do not import each other.
- Placement: plugins or Convex need it → package. Only the product UI needs it → app feature.
- A new extension point, service or package needs an ADR.

## Contracts

- The TS types in `core`, `dashboard`, `shell` and `sdk` are the contract. Docs explain intent. If they disagree, fix one in the same change.
- Every config schema has a `version`. A breaking change bumps it and adds `migrate()`.
- UI strings go through Paraglide. Styles use semantic tokens only.

## Docs and planning

- Decisions go in `docs/adr/` (one per file). Never change an accepted ADR. Write a new one that supersedes it.
- Milestones: `docs/milestones/<id>-<slug>/milestone.md`, with `tasks/` and `research/` in the same folder.
- Never edit `docs/roadmap.md` by hand. Run `pnpm roadmap`.
- Planning files never explain the system. That goes here or in a skill.
- Keep files short. Use lists. Remove sentences that add no value.
- Changing terminology, boundaries or a decision? Follow [domain conventions](docs/agents/domain.md).
- Writing research, specs, tasks, reviews or a session handoff? Use the [milestone tracker](docs/agents/issue-tracker.md).

## Git

- Branches: `<agent>/<task>`, topic parents `feat/<topic>`.
- Only the owner merges into `main` (or an agent, when he asks). Agents may rebase on `origin/dev`, run `pnpm check` and push to `dev`, unless the task is under a topic branch.
- Commits have no co-author or attribution lines.
