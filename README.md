# Dashboard Studio

A plugin-based builder for data apps: dashboards with charts, inputs and actions.

- What and why: [`docs/product.md`](docs/product.md)
- How it is built: [`docs/architecture.md`](docs/architecture.md)
- Contracts: [`docs/contracts/`](docs/contracts/)
- Decisions: [`docs/adr/`](docs/adr/)
- Plan: [`docs/roadmap.md`](docs/roadmap.md)
- Terms: [`GLOSSARY.md`](GLOSSARY.md)
- Rules for agents: [`AGENTS.md`](AGENTS.md)

## Layout

```
apps/web            composition root, routes, product features (TanStack Start, SPA)
packages/core       plugin runtime (pure TS)
packages/dashboard  domain model and contracts (pure TS)
packages/sdk        the only API for plugins
packages/ui         tokens, Mantine theme, primitives
packages/shell      app frame and slots
packages/convex     backend
plugins/*           one package per plugin
```

## Start

```sh
pnpm install
pnpm check
```

Status: contracts and docs only. Implementation starts in M1.
