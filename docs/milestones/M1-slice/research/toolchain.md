# Vite+ package tasks with Turborepo

On 2026-12-01, a disposable pnpm workspace on Windows ran package-local `vp test` through Turbo. The first run passed, an unchanged run replayed the cached result, and changing a source file invalidated that result.

## Reproduce locally

- Use Node 26.13.1, pnpm 12.23.0, root `turbo@2.11.13`, and `vite-plus@1.8.0` in the package. The Vite+ install reported Vitest 5.1.1. A global `vp` install is optional. [Vite+ project-local CLI](https://viteplus.dev/guide/local-cli)
- Create a git-initialized pnpm workspace with `packages/*` and an ESM package named `@trial/probe`. Set its `test` script to `vp test`. In root `turbo.json`, set `tasks.test.outputs` to an empty array. Ignore `node_modules/` and `.turbo/`.
- Add `answer.ts` exporting `answer = 42` and `answer.test.ts` importing it and asserting equality to `42` using `test` and `expect` from `vite-plus/test`. Run `pnpm install` and stage the fixture, manifests, configuration and lockfile for hashing. [Vite+ test runner](https://viteplus.dev/guide/test)
- Run `pnpm exec turbo run test --filter @trial/probe --cache local:rw` for each step below. The trial used the installed Windows pnpm binary directly. The default `node` and `pnpm` mise shims attempted writes outside the workspace when resolving the versions, so the trial used the existing Vite+ managed toolchain on PATH.

| Input | Turbo cache | Result |
|---|---|---|
| Initial value `42` | Miss, `1cb9eb46264d0376` | One passing test |
| Same value and config | Hit, `1cb9eb46264d0376` | Replayed passing test |
| Source changed to `43`, expectation still `42` | Miss, `212319206260281a` | Assertion failed as expected, exit 1 |
| Source restored to `42` | First run missed under `a2bbac0161423d44`, next run hit the original hash | Both passed. The transient hash difference was uninvestigated. |

## M1 configuration

- Keep pnpm as the workspace and catalog manager. Declare `vite-plus` in the catalog and in the packages that use `vp`. Run package scripts through Turbo and let it own task caching. Use a package's `vite.config.ts` for Vite and test options. Put shared format and lint rules in a root `vite.config.ts` with package overrides. [Vite+ monorepo config](https://viteplus.dev/guide/monorepo)
- The current root `turbo.json` only schedules `typecheck` with `^typecheck`, and `pnpm check` also runs boundaries. Preserve both while adding package tasks. Include any shared root tool configuration and relevant environment inputs in each affected task's hash. Declare actual build output paths where restoration is needed. The test-only experiment verified log replay and source invalidation. Build output restoration, app feature import rules and the token lint rule are verification items for M1. [Turbo caching](https://turborepo.dev/docs/crafting-your-repository/caching)
