# Matt Pocock workflow ecosystem: what you can reuse, what you should change

## Source inventory

I started from [`llms.txt`](https://www.aihero.dev/llms.txt). Important finding: it is **not a content catalogue**; it is a discovery surface. It points agents to the site's stable discovery/API endpoints, `sitemap.md`, `skills.md`, route families, Markdown twins and structured resource/search APIs. For workflow research, [`skills.md`](https://www.aihero.dev/skills.md) is the useful next index. citeturn855127view0turn160551view0

The current public skill documentation is organized roughly as: Getting Started → Main Flow → Shaping → Engineering → Productivity → Reference. The documented main flow is `grill-with-docs → to-spec → to-tickets → implement → code-review → retro`; Matt explicitly warns elsewhere that treating this as a rigid pipeline is wrong because branches matter. citeturn160551view0turn878867search3

The GitHub repository is more authoritative/current than some website pages. `main` was still changing on **November 30, 2026**; the latest visible commit in the fetched history is `fe3b143` (“implement: commit before calling code-review”). Several older website/catalogue surfaces still expose renamed terms such as `to-prd`, `to-issues`, and `domain-model`; therefore I treated current `SKILL.md` files and current repo docs as source of truth. citeturn926111view0turn160551view0

Most useful sources for your workflow:

| Priority | Source | Why |
|---|---|---|
| Highest | [`skills/engineering/README.md`](https://github.com/mattpocock/skills/blob/main/skills/engineering/README.md) | Current released engineering inventory and invocation model. citeturn411319search6 |
| Highest | [`setup-matt-pocock-skills/SKILL.md`](https://github.com/mattpocock/skills/blob/main/skills/engineering/setup-matt-pocock-skills/SKILL.md) | Current repo conventions: tracker, `GLOSSARY.md`, ADRs, `docs/agents/*`. citeturn242062view1turn242062view2 |
| Highest | [`grill-with-docs`](https://www.aihero.dev/skills-grill-with-docs) | Interview + terminology + ADR behavior and known persistence gap. citeturn855127view1 |
| Highest | [`handoff/SKILL.md`](https://github.com/mattpocock/skills/blob/main/skills/productivity/handoff/SKILL.md) | Existing handoff is extremely small and deliberately temporary. citeturn411319search2 |
| Highest | [`wayfinder`](https://www.aihero.dev/skills-wayfinder) | Already models destination, multi-session decisions, human tasks and handoff boundaries. citeturn511934view2 |
| High | [`to-spec`](https://www.aihero.dev/skills-to-spec) | Durable decision/spec synthesis after grilling. citeturn511934view3 |
| High | [`to-tickets`](https://www.aihero.dev/skills-to-tickets) | Work decomposition, blockers and fresh-context sizing. citeturn160551view2turn866334search2 |
| High | [`research`](https://www.aihero.dev/skills-research) | Already persists cited research into repository Markdown. citeturn160551view4turn411319search3 |
| High | [`software-factory`](https://github.com/mattpocock/skills/tree/main/skills/in-progress/software-factory) | Factory vocabulary/design discipline; **in progress**, not workflow persistence. citeturn703725search0turn703725search3 |
| Interesting, experimental | `chief-of-staff` | Shared durable wiki plus delegation; overlaps strongly with your future engineering-home idea. citeturn411319search4turn411319search5 |
| Interesting, experimental | `loop-me` | Explicit goals, workflow specs, human checkpoints and “implementable without another question” completion criterion. citeturn411319search1 |

## What upstream already solves

Your desired system overlaps upstream considerably more than the earlier prototype assumed.

| Need | Upstream status | What actually exists |
|---|---|---|
| Interview / grilling | **Solved** | `grilling`; `grill-with-docs` composes grilling with domain-modeling. Questions happen in rounds rather than one giant questionnaire. citeturn855127view1 |
| Persist terminology | **Solved** | `domain-modeling` / `grill-with-docs` writes resolved terminology immediately to `GLOSSARY.md`. citeturn855127view1turn411319search6 |
| Rename `CONTEXT.md` | **Explicitly solved** | Current setup detects legacy `CONTEXT.md`/`CONTEXT-MAP.md`, offers `git mv` to `GLOSSARY.md`/`GLOSSARY-MAP.md`, and updates domain instructions. The public v1.3 changelog dates this convention change to October 5, 2026. citeturn242062view0turn160551view0 |
| ADRs | **Solved** | `domain-modeling` writes ADRs only for decisions that are hard to reverse, surprising without context and involve a genuine trade-off. citeturn855127view1 |
| Research persistence | **Solved** | `research` writes one cited Markdown file into the repo's existing notes convention, using primary sources. citeturn411319search3turn160551view4 |
| Requirements → durable spec | **Mostly solved** | `to-spec` records decisions already made in the conversation; it explicitly exists because context windows end. citeturn511934view3 |
| Completion/destination | **Strongly solved for large planning** | `wayfinder` starts by naming a Destination and finishes when nothing remains to decide before build. Its map also keeps “Decisions so far”, “Not yet specified”, and “Out of scope”. citeturn511934view2 |
| Human actions | **Solved in wayfinder** | `wayfinder` has a `task` decision-ticket type for manual work blocking a decision, producing a precise human checklist when necessary. citeturn511934view2 |
| Work decomposition | **Solved, but tracker assumptions differ** | `to-tickets` creates tracer-bullet tickets with blocking edges and sizes them for one fresh context. citeturn866334search2 |
| Coding | **Solved** | Released `implement`, `implement-spec`, `tdd`, `code-review`, `pr`, diagnosis and retro skills already compose implementation and verification. citeturn411319search6 |
| Cross-agent code review | **Solved for code** | `code-review` runs independent Standards and Spec agents; neither sees the other's reasoning. citeturn160551view3turn511934view4 |
| Cross-agent design/research review | **Not directly solved** | No released equivalent that says “take Claude's reasoning artifact and independently challenge it as ChatGPT”. Existing skills can be composed for this, but this convention is yours. |
| Session progression/history | **Not solved by main flow** | `grill-with-docs` deliberately writes only glossary terms and qualifying ADRs; “everything else” remains in the conversation. Its own docs call loss/softening of those decisions the most serious complaint. citeturn855127view1 |
| Durable cross-environment handoff | **Not solved** | Released `handoff` explicitly writes to OS temp, outside the workspace. citeturn411319search2turn926111view1 |
| Shared knowledge/wiki | **Experimental solution exists** | In-progress `chief-of-staff` looks for an existing shared wiki first, maintains `index.md` plus topic pages, uses citations/pointers rather than copying sources, dates claims, and has ingest/query/lint operations. citeturn411319search4turn411319search5 |
| Software factory | **Different problem** | The in-progress skill supplies vocabulary/design constraints for automated agent infrastructure; it does not itself maintain your glossary/docs or implement a chat→handoff→docs pipeline. citeturn703725search0turn703725search6 |

That last point is important. **Software Factory does not already solve your documentation workflow.** Its purpose is narrower: define a factory as tasks/runs/triggers/runners plus services such as ticket tracker, git host, orchestrator and observability platform. For every task it asks what triggers it, what it reads/writes, what follows, where the human re-enters and how duplicate runs are prevented. It recommends starting slowly with automated checks/review/human review before increasing automation. citeturn703725search3turn703725search6

It therefore remains useful later, but **do not let its “task” vocabulary dictate your human project work-item terminology**. In that skill, “task” specifically means a reusable factory operation such as review/explore/implement/ratchet, not a milestone work item. citeturn703725search0

## The important overlap you were missing

`grill-with-docs` already implements much of your proposed “chat design session”: it reads the codebase instead of asking answerable questions, challenges terminology, modifies `GLOSSARY.md` inline, and records only durable architectural choices as ADRs. The documentation explicitly says it is for one-session planning; `wayfinder` is the corresponding multi-session mechanism. citeturn855127view1

`wayfinder` is especially close to your desired **purpose → requirements → progression → actions → endpoint** model. Its Destination defines what “finished” means; decision tickets represent unresolved questions; fog records questions that cannot yet be formulated; out-of-scope prevents drift; manual tasks represent user actions; resolved tickets form the progression/history. citeturn511934view2

However, it is deliberately heavier than your desired normal chat workflow. It persists the map to an issue tracker and expects separate decision tickets. Upstream itself says not to use it for a well-scoped single-session feature. citeturn160551view5

`to-spec` is also closer to a handoff than its name suggests: it explicitly exists to preserve settled decisions across context-window boundaries and must not invent new ones. But upstream treats the resulting **spec** as the durable implementation destination, normally in the issue tracker—not as a general session continuation artifact. citeturn511934view3

Most importantly, upstream itself documents the exact gap you care about: after `grill-with-docs`, non-glossary/non-ADR decisions stay only in the conversation; later synthesis can weaken precise answers; the current advice is to immediately feed the conversation to `to-spec` and then re-check the spec against the answers. citeturn855127view1

So your repo-persisted handoff is not redundant. It fills a real acknowledged gap.

## Minimal adaptation I recommend

Do **not fork the engineering ecosystem**. Keep released upstream skills unchanged wherever their output semantics fit. The repo explicitly describes the skills as small, composable and adaptable, while managed plugin installation auto-updates and editable installations require manual updates. Forking many skills therefore creates avoidable maintenance cost. citeturn511934view1

I would make exactly **one small behavioral adaptation plus project conventions**.

| Component | Recommendation |
|---|---|
| `grilling` | Keep upstream unchanged. |
| `domain-modeling` | Keep upstream unchanged. |
| `grill-with-docs` | Keep upstream unchanged for codebase-aware sessions. |
| `research` | Keep unchanged. Configure repository location by convention. |
| `wayfinder` | Keep available; use only for genuinely multi-session foggy efforts. |
| `to-spec` | Keep semantics; adapt tracker output through tracker configuration only if needed. |
| `to-tickets` | Keep decomposition algorithm; configure your milestone Markdown tracker through `docs/agents/issue-tracker.md`. |
| implementation/review/retro | Keep upstream. |
| `software-factory` | Install separately only while designing factory automation; it is in-progress and intentionally absent from the normal plugin. citeturn878867search0 |
| `handoff` | **Create a tiny repo-persistent variant/overlay for chat use.** Keep upstream temporary handoff available for coding-agent context resets. |
| engineering-home | Convention first; do not copy `chief-of-staff` wholesale yet. Borrow its historical/citation principles. |

Current setup explicitly supports “Other” trackers: the user describes the workflow and setup writes `docs/agents/issue-tracker.md` as freeform instructions. Therefore your accepted `docs/milestones/<milestone>/...` Markdown convention does **not require rewriting `to-spec` or `to-tickets` first**. Configure the tracker adapter and test whether those skills honor it. citeturn242062view2

This is preferable to pretending your milestone files are upstream's `.scratch` tracker. `.scratch/<feature>/issues/<NN>-slug.md` is specifically the built-in **local tracker** convention, whereas your milestone hierarchy is intentional project structure. Upstream allows a custom tracker description. citeturn242062view2turn866334search2

### Chat handoff

The upstream handoff is only 11 substantive lines. It already has two excellent rules: tailor the handoff to what the **next session will be used for**, and never duplicate specs/ADRs/issues/commits/diffs—link them. citeturn411319search2

Your chat version should preserve those rules and change only persistence plus structure:

```markdown
# <Session / effort>

## Purpose
Why this session exists; problem being resolved.

## Destination
Expected deliverables and observable completion criteria.

## Scope and requirements
In scope, constraints, requirements, out of scope.

## Starting context
Only pointers to authoritative docs/code/previous handoffs.

## Progression
Important approaches explored and why thinking changed.

## Findings and decisions
Resolved findings; decisions; rejected alternatives; unresolved questions.
Link glossary/ADR/research where already durable.

## Deliverables
What was actually produced or changed, with repo paths.

## Actions
Owner → action → expected result/blocker.
Separate human actions from agent actions.

## Continuation
Exact objective for the next session; first useful action; stop condition.

## Suggested skills
Relevant upstream skills for the next agent.

## References
Repo paths, source links, revision where useful.
```

Store selected chat handoffs as e.g. `docs/handoffs/YYYY-MM-DD-<slug>.md`. Do **not** automatically create one per conversation. A handoff is justified when another environment/session really needs continuity.

The distinction becomes clean:

**Coding-agent `/handoff`** → upstream temporary file, optimized for context reset on the same machine/harness. citeturn411319search2

**Chat `/handoff`** → repository file, optimized for Claude ↔ ChatGPT ↔ cloud/local portability.

I would fork/overlay only this tiny skill, with a name such as `project-handoff` rather than silently changing upstream `handoff`. That leaves both semantics visible and avoids update conflicts.

## Cross-AI workflow and repository model

The minimal flow should be branching, not a pipeline:

```text
question / idea
     │
     ├─ small/fuzzy ── grill-with-docs
     │                    ├─ GLOSSARY.md
     │                    ├─ docs/adr/*
     │                    ├─ research as needed
     │                    └─ project-handoff when session must move
     │
     ├─ large/foggy ── wayfinder
     │                    └─ decisions → to-spec
     │
     └─ known external question ── research

settled implementation work
     │
     ├─ one context ── implement
     │
     └─ multi-context ── to-spec → to-tickets
                              │
                    milestone Markdown work items
                              │
                  implement → code-review → retro
```

This largely follows upstream's decision boundaries rather than inventing yours. `to-spec` is specifically optional when the build fits in one context; `to-tickets` can also consume the conversation directly; `wayfinder` should only appear when the route cannot fit in one session. citeturn511934view3turn160551view2turn160551view5

For **Claude ↔ ChatGPT review**, use the handoff as an index, not the thing being reviewed. Agent A produces research/design/ADR/spec plus a handoff. Agent B reads the authoritative artifacts and is explicitly asked to independently challenge requirements, assumptions, omissions and contradictions; its accepted findings are then folded into the authoritative artifact, while the review itself may remain another handoff/research note. This mirrors `code-review`'s valuable property of independent axes without forcing a new “review database”. The upstream code-review deliberately isolates reviewers to prevent one line of reasoning contaminating the other. citeturn160551view3

For repository conventions, upstream now strongly supports your `CONTEXT.md → GLOSSARY.md` change and defaults almost every repo to a single root `GLOSSARY.md` plus root `docs/adr/`. `GLOSSARY-MAP.md` is reserved for real multi-context/monorepo cases. citeturn242062view1

I would therefore target:

```text
dashboard-studio/
├── AGENTS.md
├── CLAUDE.md
├── GLOSSARY.md
└── docs/
    ├── agents/
    │   ├── domain.md
    │   └── issue-tracker.md
    ├── adr/
    ├── architecture.md
    ├── contracts/
    ├── product.md
    ├── research/
    ├── handoffs/
    └── milestones/
        └── M*/
            ├── ...
            └── work-items...
```

`docs/research/` need not be mandatory: upstream `research` explicitly says to match the repo's existing convention, so milestone-specific research can remain inside a milestone where appropriate. citeturn411319search3

For `engineering-home`, start even smaller than my previous recommendation. The experimental `chief-of-staff` gives a useful principle: a shared wiki should store **durable learned knowledge**, point to sources instead of copying them, date mutable claims, and use an index to discover topic pages. It also explicitly looks for an existing shared wiki instead of forcing a new one. citeturn411319search4

A minimal first version is enough:

```text
engineering-home/
├── README.md
├── AGENTS.md
├── index.md
├── workflow/
│   └── handoff.md
└── knowledge/
```

Add `knowledge/*` only when something reusable actually appears. No taxonomy beyond that initially.

## Implementation sequence and remaining risks

The evidence changes my earlier recommendation substantially. **Do not design a new workflow framework now.** Upstream already provides most of it.

The shortest implementation path is:

1. Rename `CONTEXT.md` → `GLOSSARY.md`; update references. This is now explicitly upstream-supported migration behavior. citeturn242062view0
2. Run/adapt the current `setup-matt-pocock-skills` logic conceptually for Dashboard Studio: keep your canonical `AGENTS.md` arrangement, add `docs/agents/domain.md` and a custom `docs/agents/issue-tracker.md` describing milestone Markdown work items. Note one upstream setup behavior: if both files exist, it currently prefers editing `CLAUDE.md`, so your `CLAUDE.md`-imports-`AGENTS.md` convention likely needs an explicit local instruction rather than blindly running setup. citeturn242062view2
3. Keep all released skills upstream.
4. Add only `project-handoff`, derived closely from upstream `handoff`: repository location + the structured destination/progression/actions sections above.
5. Test one genuine chain: ChatGPT grill/research → repo handoff → Claude independent review → accepted durable docs → milestone work item → coding agent.
6. Only after that decide whether `to-spec`/`to-tickets` need thin local forks to better understand your milestone layout.
7. Create `engineering-home` with only index/workflow/knowledge placeholders and one handoff convention.
8. Explore `software-factory` later when you start automating dispatch/review/runs. It is explicitly beta/in-progress and excluded from managed plugins, so building your durable project conventions around its exact vocabulary today would be premature. citeturn878867search0

The main unresolved risks are upstream churn, harness differences, and file-writing composition. `grill-with-docs` documents a known bug where orchestration wrappers can successfully run the interview but silently fail to perform its file-writing half; its one-line delegation also depends on `grilling` and `domain-modeling` loading correctly. citeturn855127view1 `code-review` also currently collides with Claude Code's built-in `/code-review`; upstream itself suggests a durable fork/rename as one workaround. citeturn511934view4

There is also one useful experimental idea I would **borrow, not install as architecture**: `loop-me` defines a workflow spec as done when an implementer could build it “without asking a single question.” That is close to your desired anti-vagueness criterion. Its current issue tracker discussion shows that even this still lacks a fully explicit observable **run** completion/failure boundary, so your handoff's “Destination / completion criteria” is worth retaining. citeturn411319search1turn411319search9

Finally, I could not independently inspect `deneslee/dashboard-studio` in this research run: direct web access to that GitHub URL returned 404, consistent with a private/inaccessible repository, and the GitHub app connector exposed in your message is not available to my web research tool. Therefore the Dashboard Studio-specific tree above relies only on the repository facts you supplied, not a fresh verification. I made no repository changes.

**Net result:** approximately **90% upstream + conventions, 10% customization**. The one customization justified immediately is a **repo-persistent chat handoff**. Your milestone tracker should first be expressed as upstream's configurable tracker adapter, not by rewriting planning skills. `GLOSSARY.md`, ADR/domain modeling, research, destination-oriented wayfinding, specs, ticket decomposition, implementation and code review are already substantially solved upstream. The software-factory skill is complementary future automation vocabulary, not the missing connective tissue.