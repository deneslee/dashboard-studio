# Finish planning Dashboard Studio

Start with the workflow decision and one real handoff. The destination is an approved, buildable M1 backlog plus bounded M2–M5 milestones. Product implementation starts after planning closes.

Inputs are the [planning brief](PLAN.md) and [workflow research](deep-research-report.md). The checkout already contains 23 ADRs, seven contracts, five milestone files and a generated roadmap. `CLAUDE.md` already imports `AGENTS.md`. M1 has six research questions and no task files.

## 1. Settle the workflow

- **Owner decision.** Review the decision table in the planning brief as one proposal. Confirm the repository as the project record, the glossary rename, milestone Markdown tracker, persistent handoffs and minimal separate engineering-home. Decide whether copying specs to the Claude Project is still required. Record exceptions and deferred tooling.
- **After approval.** Add a successor to [ADR-0022](../adr/0022-docs-and-planning.md) for changed decisions. Preserve all prior ADRs. Rename the glossary with history and update live references, leaving historical decision text intact.
- **Configure the existing skills.** Point `AGENTS.md` to the glossary, `docs/agents/domain.md` and `docs/agents/issue-tracker.md`. In the tracker instructions, give the exact destinations for milestone specs, tasks and research. Reuse existing milestone frontmatter. For tasks, specify only what is needed to identify the work, track status and express dependencies.
- **Exit check.** Follow the instructions from both agent entry points. A fresh reader can locate the same glossary, decision record, milestone, research note and task destination.

## 2. Prove persistence on one M1 question

1. Use the existing research skill on the Vite+/Turborepo caching question. Inspect the workspace configuration, run a representative package task twice, and compare the result after a relevant input change. Save the evidence and any remaining uncertainty in `docs/milestones/M1-slice/research/`.
2. Use the available handoff skill to write a dated note in `docs/handoffs/`. Include the destination, authoritative paths, decisions, open questions, next action and stop condition. Add a thin project-specific skill only if the existing one cannot produce that result reliably.
3. Give a fresh session in the other AI environment the branch and note. Have it independently check the evidence against the repo, then record accepted corrections in the research or canonical document. Try the tracker configuration on one resulting spec/task and check its actual path and dependency metadata.
4. Run the independent review against the local checkout. The owner waived cloud/mobile access checks and remote CI confirmation for this planning pass.

The trial passes when the second session can resume without the original chat and the expected files are present on the shared branch. Fix the specific failed step and rerun it before adapting more skills. After a successful trial, establish the approved engineering-home outside this repo with an index and the tested handoff convention. Add reusable findings there as they arise.

## 3. Resolve technical planning in parallel

| Workstream | Work and evidence required | Destination |
|---|---|---|
| Architecture and contracts | Recover the original D1–D7 text from prior artifacts or the owner. Map each decision to package internals, exports and dependency enforcement. Compare each of the seven contracts with its owning TS declarations and distinguish skeleton gaps from contradictions. | Architecture, affected contracts and qualifying ADRs. If a D-item cannot be recovered, record its missing source and whether it blocks M1. |
| Toolchain | Carry forward the caching trial. Check per-package configuration, lint, formatting, typechecking, tests, feature import restrictions, CI execution and deployment assumptions. | M1 research, tooling decisions and verifiable tasks. |
| Backend | Test both Convex Auth v2 compatibility and TanStack Start SPA routing with Convex. Trace sign-in, role checks, dashboard save, stale revision rejection and history. Review datasource persistence and secret handling against the backend contract. | M1 research, backend and data contracts. |
| UI foundation | Probe DTCG Resolver support and token generation, plugin Paraglide message loading, and controlled grid layouts across breakpoints. Record Mantine component/hook conventions and responsive shell behavior needed for the slice. | M1 research, token, shell and document contracts. |
| Plugins and domain | Trace a static query through activation, frames, widget mount/update/unmount and disposal. Identify SDK exports, conformance checks, config/document migration behavior and the interfaces later needed by variables and actions. | Plugin API, document, data and interaction contracts. |
| Product and docs | Check product scope and glossary against architecture, ADRs, contracts and milestones. Capture rejected alternatives and assign unresolved decisions to the milestone that first needs them. | Corrections in the owning document and explicit milestone deferrals. |

For each workstream, gather evidence first, resolve trade-offs with the owner, update canonical files and request independent review. Record any integration behavior that requires product wiring as a verification step in the owning M1 task.

## 4. Turn decisions into milestone work

- **M1.** Synthesize the approved decisions into the [vertical slice](../milestones/M1-slice/milestone.md) spec. Generate fresh-context-sized tasks under its `tasks/` directory, each with blockers, observable acceptance criteria and verification. Order them around the first end-to-end path from sign-in through a saved, reloaded static line chart. Map the rest of the milestone scope and each existing completion criterion to a task. Have the owner approve the spec and backlog.
- **M2 and M3** both depend on M1. Keep the two page-chrome prototypes and [ADR-0016](../adr/0016-navigation.md) decision in M2. Keep inputs, variables, cross-filtering and actions in M3.
- **M4** depends on M3. Assign the first database and secret-encryption decisions here. **M5** depends on M2 and M4. Assign LLM provider and key management here. For M2–M5, verify scope, dependencies and existing completion criteria in each milestone.

## 5. Close planning

Have a different AI review the canonical docs and M1 backlog for contradictions, missing requirements, untested assumptions and dependency gaps. Resolve findings or assign them an owner and milestone. Regenerate the roadmap with `pnpm roadmap`, inspect the diff and run `pnpm check` before push. Planning closes after the owner approves the outcome and the documentation changes are merged.
