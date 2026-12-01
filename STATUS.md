The proposed workflow is implemented locally on codex/planning-v2. The changes are uncommitted. M1 product development has not started.

| Area | Current status |
|---|---|
| Workflow | Renamed the glossary, recorded the adopted workflow in ADR-0024 (docs/adr/0024-repository-planning.md), configured the Markdown tracker and handoffs, and created the separate engineering-home (C:/_DEV/engineering-home/index.md). |
| M1 planning | Recovered D1–D7, audited all seven contracts, and wrote the M1 specification and nine dependency-linked tasks (docs/milestones/M1-slice/spec.md). Two independent Claude reviews ran, and their findings were incorporated. |
| Local verification | pnpm check passed across all nine packages. The roadmap regenerated after a Windows line-ending fix. Local probes verified Turbo cache invalidation, deterministic Terrazzo output, and shared app/plugin translations. |
| Remaining | The Convex Auth v2 + TanStack Start runtime probe was interrupted before it produced a verified result. The final review edits also await a last validation pass. |

Cloud/mobile access checks and remote CI confirmation were skipped as requested.