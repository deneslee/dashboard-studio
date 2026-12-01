# **Finish Dashboard Studio planning**

The deep research changes the direction substantially: **stop designing a custom engineering workflow.** Use the existing repository, Matt Pocock's skills and a thin persistence layer.

Target: **90% upstream skills and existing conventions, 10% customization.** Do not adopt the 80-file prototype wholesale.&#x20;

deep-research-report.md



## **1. Finalize workflow decisions**

My recommended decisions for approval:

| Topic                    | Decision                                       |
| ------------------------ | ---------------------------------------------- |
| Project source of truth  | Existing Dashboard Studio repository           |
| Planning                 | Existing Markdown milestone structure          |
| Research                 | Project repository, scoped by topic            |
| ADRs                     | Retain all 23, including rejected alternatives |
| Global knowledge         | Minimal separate `engineering-home`            |
| Agent instructions       | Canonical `AGENTS.md`                          |
| Skills                   | Upstream Matt Pocock skills                    |
| Custom skills            | Only persistent `project-handoff` initially    |
| Metadata                 | Minimal YAML frontmatter                       |
| GitHub Projects / Issues | Defer                                          |
| Google Drive             | Optional transfer mechanism                    |
| Software Factory         | Defer automation                               |
| OpenSpec                 | Do not introduce now                           |

This avoids duplicating the functionality already provided by upstream skills.

## **2. Clean up the existing documentation**

I verified the current `dev` branch through GitHub. Most required documents already exist.

| File / directory               | Action                                              |
| ------------------------------ | --------------------------------------------------- |
| `CONTEXT.md`                   | Rename to `GLOSSARY.md`; update references          |
| `AGENTS.md`                    | Update context pointers, persistence rules          |
| `CLAUDE.md`                    | Reference `AGENTS.md`; avoid duplicate instructions |
| `docs/product.md`              | Review completeness                                 |
| `docs/architecture.md`         | Resolve remaining architectural questions           |
| `docs/contracts/`              | Review all seven contracts against TS types         |
| `docs/adr/`                    | Preserve existing decisions; resolve open ones      |
| ADR-0022                       | Supersede if workflow changes are approved          |
| `docs/milestones/`             | Retain existing structure                           |
| `docs/roadmap.md`              | Regenerate, never manually maintain                 |
| `docs/agents/domain.md`        | Create                                              |
| `docs/agents/issue-tracker.md` | Create; configure existing milestone tracker        |
| `docs/handoffs/`               | Create; persistent cross-AI sessions                |

Use `setup-matt-pocock-skills` selectively, not blindly.&#x20;

deep-research-report.md



## **3. Finish the engineering workflow**

| Task                                   | Skill / approach                                             |
| -------------------------------------- | ------------------------------------------------------------ |
| Configure glossary and ADR conventions | `setup-matt-pocock-skills`                                   |
| Configure milestone Markdown tracker   | `docs/agents/issue-tracker.md`                               |
| Define metadata conventions            | Minimal shared frontmatter                                   |
| Configure research persistence         | Existing `research` skill                                    |
| Configure portable handoffs            | Existing `handoff-docs` or thin `project-handoff` adaptation |
| Define cross-AI independent review     | Short reusable instruction                                   |
| Define completion criteria             | Borrow from `wayfinder` and `loop-me`                        |
| Test skill composition                 | One real planning session                                    |
| Test cloud/mobile repository access    | Read, write, branch, PR                                      |

**Do not recreate** grilling, domain modeling, research, specification, ticket generation or implementation skills.&#x20;

deep-research-report.md



## **4. Finish Dashboard Studio technical planning**

These are separate workstreams, not sequential phases.

### **Technical planning checklist**

0/27

Architecture and structure

Recover and resolve D1–D7 folder-structure decisions

Finalize package internals and public exports

Review dependency boundaries and enforcement

Review seven contracts against TypeScript skeleton

Toolchain

Vite+ inside Turborepo and pnpm

Per-package configuration and caching

Linting, formatting, typechecking, testing and CI

Development environments and deployment constraints

Backend and data

Convex Auth v2 compatibility

TanStack Start SPA integration

Schema, revisions, history and authorization

Datasource and persistence interfaces

UI foundation

Mantine component and hook conventions

Component composition and separation of concerns

DTCG token pipeline: Terrazzo vs Style Dictionary

Paraglide messages across plugins

React-grid-layout v2 controlled layouts and breakpoints

Responsive shell and mobile behavior

Plugin and domain architecture

Registry, lifecycle, services, events

SDK and conformance kit

Widget mounting and configuration contracts

Document migrations and versioning

Data frames, variables and action interfaces

Documentation audit

Product scope and glossary consistency

Architecture, ADR and contract consistency

Record rejected alternatives and unresolved questions

Explicitly defer decisions not required for current work

For each workstream: `research` → `grill-with-docs` → update relevant canonical documents → independent review.

Use `wayfinder` only where multiple sessions and substantial unresolved decisions justify it.

## **5. Finish milestone planning**

Existing milestone dependencies

| Milestone           | Remaining planning                                                 |
| ------------------- | ------------------------------------------------------------------ |
| M1 – Vertical slice | Resolve six existing research questions; finalize spec and tickets |
| M2 – Shell          | Prototype page chrome alternatives; resolve ADR-0016               |
| M3 – Interaction    | Specify variables, inputs, cross-filtering and actions             |
| M4 – Server data    | Select first database; decide secret encryption                    |
| M5 – Search and AI  | Select LLM provider and key management                             |

Keep later milestone plans lightweight. **Only M1 needs implementation-ready tickets now.**

Use `to-spec` and `to-tickets` for sufficiently understood work.

## **6. Create global engineering knowledge**

Outside Dashboard Studio, minimal initially:

engineering-home/\
├── README.md\
├── AGENTS.md\
├── index.md\
├── workflow/\
│   └── handoff.md\
└── knowledge/

Populate organically with tools, libraries, reusable patterns, AI capabilities and previous findings. Borrow `chief-of-staff` conventions; no custom knowledge-management system yet.

## **7. Final review and closure**

Planning is complete when:

- Workflow decisions approved and documented.
- Canonical documentation consistent, without unnecessary duplication.
- All architectural blockers resolved or explicitly deferred.
- Cross-AI handoff and persistence tested.
- M1 specification and dependency-aware tickets approved.
- M2–M5 scope, dependencies and completion criteria recorded.
- Independent AI review completed.
- Documentation changes merged and roadmap regenerated.

## **Execution order**

| Session | Objective                                                         | Environment          |
| ------- | ----------------------------------------------------------------- | -------------------- |
| 1       | Approve workflow decisions; update docs and skill configuration   | Chat + coding agent  |
| 2       | Test cross-AI handoff and persistence                             | ChatGPT + Claude     |
| 3       | Resolve architecture and D1–D7                                    | Chat                 |
| 4–7     | Research remaining technical workstreams, parallel where possible | Chat / Deep Research |
| 8       | Consolidate decisions, contracts and architecture                 | Coding agent         |
| 9       | Independent full planning review                                  | Different AI         |
| 10      | Generate M1 specification and tickets                             | Chat + coding agent  |

**Start with sessions 1–2.** Stop iterating on workflow architecture after the real-world trial succeeds.

**Outstanding uncertainties:** D1–D7 contents still need recovery; cloud write capability and current CI execution remain unverified. The one-repository approach, glossary rename and deferral of OpenSpec are recommendations, not previously approved decisions. No repository changes made.