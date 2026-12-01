# Research: file and folder structure

- **Question:** How should files and folders inside each package be organized before M1, and how do we enforce it?
- **Date:** 2026-11-29
- **Scope:** pnpm + Turborepo monorepo, TS 7, Vite+, TanStack Start (SPA), Convex. Current state: every package has a flat `src/`.
- **Labels:** **[E]** = evidence from a primary source. **[J]** = judgment for this repo. **[C]** = community opinion.

## 1. Summary

- **Concept folders, not kind folders.** Official sources (React, VS Code, Convex, Bulletproof React) group code by feature or concept. No primary source recommends top-level `types/`, `utils/`, `hooks/` folders for a growing codebase. React says "don't overthink it" and limit nesting to 3–4 levels.
- **No barrel per folder.** Vite, Turborepo, Next.js/Vercel, Atlassian and the TanStack maintainer all name per-folder `index.ts` re-export files as a cost: more modules loaded in dev, slower tests and TS, and accidental cycles. One entry file per package `exports` entry is fine. That is a library entry point, not a folder barrel.
- **Type-only barrels are cheap at runtime.** `export type` is removed from the JS output, so it costs nothing in Vite. Most of `core` and `dashboard` is type-only today. The runtime cost applies to `ui`, `shell`, `sdk` and feature code.
- **Subpath `exports` are for real seams, not for every module.** Node and Turborepo endorse subpaths, and `exports` blocks deep imports. Use subpaths for runtime/environment splits (`./testing`, CSS, Convex API). Do not use one subpath per file.
- **Use `#/` subpath imports inside a package.** Node 24.14+, TS 6+ (`bundler`), Vite and esbuild support `"imports": { "#/*": "./src/*" }`. Turborepo recommends `imports` over `tsconfig` `paths` for just-in-time packages.
- **`turbo boundaries` is cross-package only.** It checks undeclared dependencies, files outside the package and tag rules. It cannot check folders inside a package. It is still experimental.
- **oxlint can enforce most in-package rules natively.** It has `no-restricted-imports` with `patterns` (`group` gitignore globs or `regex`), `import/no-cycle` and `import/no-relative-parent-imports`. Rules can be scoped with `overrides`. It has no native `import/no-restricted-paths` or `no-internal-modules`.
- **dependency-cruiser does not work with TS 7.0.** It needs TS ≥ 7.1 (beta in Nov 2026). With TS 7.0 it behaves as if no TS compiler is installed. This supports ADR-0014 ("no dependency-cruiser for now").
- **Convex has fixed rules.** Functions live in `convex/`. File paths become API names, and path parts allow only letters, digits, `_` and `.` (no kebab-case). `"use node"` files hold only actions. Local components go in `convex/components/<name>/`.
- **TanStack Router:** route files live in `src/routes`. A `-` prefix excludes a file or folder from the route tree. A `(group)` folder adds no URL segment. The docs do not prescribe where feature code goes.

## 2. Findings

### 2.1 Inside a package: concept vs kind folders, colocation, depth, naming

**Grouping**

- [E] React's own guidance names two approaches: by feature/route and by file type. It recommends colocation: keep files that change together close to each other. ([React: File Structure, legacy docs](https://legacy.reactjs.org/docs/faq-structure.html)) I found no file-structure page on react.dev.
- [E] React advises a maximum of three or four nested folders, and not to spend more than five minutes choosing at the start. ([React: File Structure](https://legacy.reactjs.org/docs/faq-structure.html))
- [E] VS Code organizes code by layer (`base`, `platform`, `editor`, `workbench`), then by target environment (`common`, `browser`, `node`, …). Each contribution in `workbench/contrib/<name>` has one entry file and exposes its internal API from one file. Other contributions must not reach into its internals. ([VS Code: Source Code Organization](https://github.com/microsoft/vscode/wiki/Source-Code-Organization))
- [E] Convex recommends thin public functions and most logic in a folder like `convex/model`. ([Convex: Best Practices](https://docs.convex.dev/understanding/best-practices/))
- [C] Bulletproof React puts most code in `src/features/<feature>` and forbids imports across features. Data flows shared → features → app. It also stopped recommending feature barrels because of Vite. ([Bulletproof React: Project Structure](https://github.com/alan2207/bulletproof-react/blob/master/docs/project-structure.md))

**Tests, stories, styles**

- [E] Vitest's default `include` is `**/*.{test,spec}.?(c|m)[jt]s?(x)`. Colocated `*.test.ts` files work with no config. ([Vitest: include](https://vitest.dev/config/include))
- [E] Vitest `projects` supports monorepos (`projects: ['packages/*']`). ([Vitest: Test Projects](https://vitest.dev/guide/projects))
- [E] React's feature example colocates CSS, JS and tests in one folder. ([React: File Structure](https://legacy.reactjs.org/docs/faq-structure.html))

**Naming**

- [E] TS follows the case rules of the file system. An import with the wrong case works on a case-insensitive file system (Windows, macOS default) and fails on Linux CI. `forceConsistentCasingInFileNames` catches it. ([TSConfig: forceConsistentCasingInFileNames](https://www.typescriptlang.org/tsconfig/forceConsistentCasingInFileNames.html))
- [E] Google's JS guide: file names are all lowercase, with `_` or `-`. ([Google JS Style Guide](https://google.github.io/styleguide/jsguide)) Google's TS guide uses `snake_case` files. ([Google TS Style Guide](https://google.github.io/styleguide/tsguide.html))
- [E] TanStack route file names map to URL segments, so they are lowercase by nature (`posts.$postId.tsx`). ([TanStack Router: File Naming Conventions](https://tanstack.com/router/latest/docs/framework/react/routing/file-naming-conventions))
- [E] Convex module path parts allow only alphanumerics, underscores and periods. Convex docs use camelCase (`myFunctions.ts`). ([Convex: Query names](https://docs.convex.dev/functions/query-functions/), [convex-py issue #8, error text from the Convex Rust client](https://github.com/get-convex/convex-py/issues/8))
- Disagreement: the React FAQ examples use PascalCase component files (`Avatar.js`). No official React rule exists either way.

### 2.2 Barrel files

| Effect | Evidence |
|---|---|
| Vite dev | Importing one name from a barrel makes Vite fetch and transform every file in it. Vite says to avoid barrels and import directly. ([Vite: Performance](https://vite.dev/guide/performance)) |
| Vite + workspace packages | Vite treats linked workspace packages as source and does not pre-bundle them. ([Vite: Dependency Pre-Bundling](https://vite.dev/guide/dep-pre-bundling)) So a barrel in a just-in-time package costs the same as an app barrel. |
| Import cost | Runtimes load every module a barrel imports. Tree-shaking is a bundler step and does not help dev or tests. ([Vercel: How we optimized package imports in Next.js](https://vercel.com/blog/how-we-optimized-package-imports-in-next-js)) |
| TS, tests, CI | Atlassian removed barrels in Jira: TS highlighting improved by >30%, local unit tests ran ~50% faster and CI build minutes dropped 75%. ([Atlassian: 75% faster builds by removing barrel files](https://www.atlassian.com/blog/how-we-build/faster-builds-when-removing-barrel-files)) |
| Tooling in general | A few barrels are fine. A barrel in every folder is the problem. ([Marvin Hagemeister, Preact team: The barrel file debacle](https://marvinh.dev/blog/speeding-up-javascript-ecosystem-part-7/)) |
| Cycles | A file that imports its own folder's barrel creates a cycle. Barrels also cannot make modules private. ([TkDodo, TanStack Query maintainer: Please Stop Using Barrel Files](https://tkdodo.eu/blog/please-stop-using-barrel-files)) |
| Build tree-shaking | Rolldown follows re-exports through modules marked side-effect-free and skips unused ones. Mark them with `"sideEffects"` in `package.json`. ([Rolldown: Dead Code Elimination](https://rolldown.rs/in-depth/dead-code-elimination)) Rolldown's `lazyBarrel` is experimental and off by default. ([Rolldown: Lazy Barrel](https://rolldown.rs/in-depth/lazy-barrel-optimization)) |
| Monorepo | Turborepo lists "avoiding barrel files" as a benefit of `exports`, and calls barrels hard for compilers and bundlers. ([Turborepo: Structuring a repository](https://turborepo.com/docs/crafting-your-repository/structuring-a-repository)) |

- **Where barrels are OK:** a library needs one entry file per public entry point. ([TkDodo](https://tkdodo.eu/blog/please-stop-using-barrel-files)) Node's `exports` exists to define a package's public interface. ([Node.js: Packages](https://nodejs.org/api/packages.html))
- **Trade-off Atlassian accepted:** without barrels, packages lose an easy public-API boundary and file moves touch more imports. ([Atlassian](https://www.atlassian.com/blog/how-we-build/faster-builds-when-removing-barrel-files))
- **Per package vs per folder:** every source above accepts one entry per public entry point. None accepts one barrel per folder.
- [J] TS removes `export type` from the output (`verbatimModuleSyntax` is on in `tsconfig.base.json`), so type-only barrels have no runtime cost. They still make TS load the files.

### 2.3 Package `exports`, subpaths, just-in-time packages

- [E] With `exports`, Node blocks every path that is not listed (`ERR_PACKAGE_PATH_NOT_EXPORTED`). Node says this is not strong encapsulation: absolute paths still load. ([Node.js: Packages](https://nodejs.org/api/packages.html))
- [E] Node recommends listing each subpath while there are few. Use patterns (`"./features/*.js"`) when there are many, and `null` targets to hide private folders. ([Node.js: Subpath patterns](https://nodejs.org/api/packages.html#subpath-patterns))
- [E] `imports` entries start with `#` and apply only inside the package. `#/` became valid in Node 25.4 / 24.14. ([Node.js: Subpath imports](https://nodejs.org/api/packages.html#subpath-imports))
- [E] TS 6.0 supports `#/` under `moduleResolution` `nodenext` and `bundler`. ([TypeScript 6.0 release notes](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-6-0.html)) A TS maintainer confirms `imports` need no matching `paths`. ([TypeScript PR #62844](https://github.com/microsoft/TypeScript/pull/62844))
- [E] esbuild accepts `#/` since Dec 2025. ([esbuild commit 6f8ec15](https://github.com/evanw/esbuild/commit/6f8ec15b15e70ff29a1966bf7b3bd24f8d6a0f5a)) Vite resolves `#` imports from the nearest `package.json`. ([Vite resolve plugin source](https://github.com/vitejs/vite/blob/main/packages/vite/src/node/plugins/resolve.ts))
- [E] Turborepo just-in-time packages export `.ts` files directly and have no build step. Limits: the consumer must transpile, `paths` cannot be used, there is no cached build, and type errors in a dependency show up in its dependents. ([Turborepo: Internal Packages](https://turborepo.com/docs/core-concepts/internal-packages))
- [E] Turborepo recommends Node subpath `imports` over `paths` for just-in-time packages. Targets point at `src`, and imports use `.ts` extensions (`#utils.ts`). Extensionless imports need fallback arrays. ([Turborepo: TypeScript guide](https://turborepo.com/docs/guides/tools/typescript))
- [C] Vite (oxc-resolver) only takes the first item of a fallback array, so Turborepo's extensionless fallback list may not work in Vite. ([Habr article, Aug 2026, citing Vite issue #16153](https://habr.com/ru/articles/1074190/)) Writing explicit `.ts` extensions avoids the problem. Vite also says explicit extensions save resolve work. ([Vite: Performance](https://vite.dev/guide/performance))
- [E] For bundler projects TS recommends `moduleResolution: bundler`, `allowImportingTsExtensions` and `noEmit`. It also advises against `"type": "module"` in bundler projects for now. ([TS: Choosing Compiler Options](https://www.typescriptlang.org/docs/handbook/modules/guides/choosing-compiler-options.html)) The repo sets `"type": "module"` in every package. Low risk with Vite. Noted here only.

**When are subpaths worth it?** [J], based on the sources above:

| Use a subpath when… | Example here |
|---|---|
| The code runs in a different environment or loads different deps | `@studio/sdk/testing` (test-only DOM helpers), Convex server code |
| The asset is not JS | `@studio/ui/tokens.css` |
| A heavy or optional part should not load with the main entry | A future `@studio/ui/charts-theme` |
| A generated artifact has its own consumers | `@studio/convex/api` (Convex `_generated/api`) |

Do not add a subpath per module. That moves the folder structure into the public API, and every internal move becomes a breaking change.

### 2.4 Monorepo layout: Turborepo and pnpm

- [E] Turborepo recommends `apps/` for apps and `packages/` for everything else. It does not support nested packages (`apps/a` and `apps/a/b`). Grouping folders need globs like `packages/group/*` and no `package.json` in the group folder. ([Turborepo: Structuring a repository](https://turborepo.com/docs/crafting-your-repository/structuring-a-repository)) `plugins/*` is a valid third glob.
- [E] Treat each package as its own unit with its own `tsconfig.json`. Avoid `../` across package boundaries. A root `tsconfig.json` is usually not needed. ([Turborepo: Structuring a repository](https://turborepo.com/docs/crafting-your-repository/structuring-a-repository), [Turborepo: TypeScript guide](https://turborepo.com/docs/guides/tools/typescript))
- [E] Turborepo advises against TS project references with Turborepo: one more config point and one more cache layer, for little benefit. ([Turborepo: TypeScript guide](https://turborepo.com/docs/guides/tools/typescript))
- [E] `turbo boundaries` reports two violations: imports of files outside the package directory, and imports of undeclared packages. Tags add allow/deny rules between packages, and they apply transitively. The feature is experimental. ([Turborepo: boundaries](https://turborepo.com/docs/reference/boundaries)) **Confirmed:** it has no rules for folders inside a package.
- [E] The `workspace:` protocol makes pnpm refuse anything but a local package. ([pnpm: Workspace](https://pnpm.io/workspaces)) pnpm's non-flat `node_modules` gives each package only its direct dependencies. ([pnpm: Motivation](https://pnpm.io/motivation)) This makes undeclared imports fail, on top of `turbo boundaries`.
- [E] Backstage (a plugin-based monorepo) splits one plugin into several packages by role: `x`, `x-backend`, `x-react`, `x-node`, `x-common`. Plugins never import another plugin's non-library packages. Its advice: keep code's exposure as low as possible. ([Backstage: Architecture overview](https://github.com/backstage/backstage/blob/master/docs/overview/architecture-overview.md), [Backstage ADR011](https://backstage.io/docs/architecture-decisions/adrs-adr011/))
- [J] One package per concept (option 3) adds a `package.json`, `tsconfig.json`, `turbo.json`, tags and a Turborepo task per concept. Today `core` is about 250 lines in 7 files, so that overhead is too high. Split a package when a second consumer or a different runtime needs part of it (the Backstage rule), not by default.

### 2.5 React app structure and TanStack Router / Start

- [E] Start uses Router's file-based routes in `src/routes`. `__root.tsx` is required. Next to it are `router.tsx` and the generated `routeTree.gen.ts`. ([TanStack Start: Routing](https://tanstack.com/start/latest/docs/framework/react/guide/routing))
- [E] File naming conventions ([TanStack Router: File Naming Conventions](https://tanstack.com/router/latest/docs/framework/react/routing/file-naming-conventions)):
  - `-` prefix: the file or folder is excluded from the route tree. Use it to colocate logic in route folders.
  - `(folder)`: a route group. The folder name is not added to the URL.
  - `_` prefix: pathless layout route. `_` suffix: un-nest from the parent.
  - `.` and folders both express nesting, and can be mixed. `route.tsx` is the route file of a folder.
- [E] File-based routing gives automatic code splitting and generated types. Virtual file routes exist if the file layout does not fit. ([TanStack Router: File-Based Routing](https://tanstack.com/router/latest/docs/framework/react/routing/file-based-routing))
- [E] Start's import protection blocks `*.server.*` files in the client build and `*.client.*` files in the server build, by default. ([TanStack Start: Import Protection](https://tanstack.com/start/latest/docs/framework/react/guide/import-protection)) SPA mode has no server functions in use today, but the suffixes are reserved.
- Gap: neither React nor TanStack says where feature code lives relative to routes. The options are colocated `-components/` folders under routes, or a separate `features/` folder. Bulletproof React [C] uses `features/` and keeps route files as composition.

### 2.6 Convex

- [E] Functions live in `convex/` by default. `convex.json` (next to `package.json`) can move it with `functions`. ([Convex: convex.json](https://docs.convex.dev/production/project-configuration))
- [E] The file path is the API name: `convex/foo/myQueries.ts` → `api.foo.myQueries.listMessages`. ([Convex: Queries](https://docs.convex.dev/functions/query-functions/))
- [E] `"use node"` files must not contain queries or mutations. Files without it must not import files with it. Helper files that use Node libraries also need the directive. ([Convex: Runtimes](https://docs.convex.dev/functions/runtimes))
- [E] Keep business logic in plain TS helpers (`convex/model/*`), and keep public functions thin. Use `internal.*` for scheduled and `ctx.run*` calls. ([Convex: Best Practices](https://docs.convex.dev/understanding/best-practices/))
- [E] A component is a folder with `convex.config.ts`, laid out like a `convex/` folder. Local components go in `convex/components/<name>/`, installed with `app.use()` in `convex/convex.config.ts`. Components have no `ctx.auth` and no app env vars. Code outside a component imports only `_generated/component` from it. ([Convex: Authoring Components](https://docs.convex.dev/components/authoring))
- [E] Packaged (npm) components need their own codegen and build step. They expose `./convex.config.js` and `./_generated/component.js` entry points. ([Convex: Authoring Components](https://docs.convex.dev/components/authoring)) This matters for plugin backend parts (the `backend` extension point).
- [E] Convex's official Turborepo template puts the backend in `packages/backend/convex/` and has no `exports`. Apps deep-import `_generated`. ([Convex monorepo template](https://github.com/convex/turbo-expo-nextjs-clerk-convex-monorepo), [its backend package.json](https://raw.githubusercontent.com/convex/turbo-expo-nextjs-clerk-convex-monorepo/main/packages/backend/package.json)) Our "no deep imports" rule needs explicit `exports` instead.
- [E] Convex works with TS 7 with no extra config. ([Convex: convex.json](https://docs.convex.dev/production/project-configuration)) The Convex ESLint plugin runs in oxlint as a JS plugin. ([Convex: Oxlint](https://docs.convex.dev/linting/oxlint))

### 2.7 Enforcing in-package boundaries

| Tool | Can do | Limits | Status |
|---|---|---|---|
| `turbo boundaries` | Undeclared deps, files outside the package, tag rules | **Cross-package only** ([docs](https://turborepo.com/docs/reference/boundaries)) | Experimental |
| Package `exports` | Blocks deep imports from other packages | Not strong. Does nothing inside a package ([Node](https://nodejs.org/api/packages.html)) | Stable |
| oxlint `no-restricted-imports` | `paths`; `patterns` with `group` (gitignore globs) or `regex`; `importNames`, `allowTypeImports` ([docs](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-restricted-imports.html)) | Matches the **raw specifier**, not the resolved path. Rust regex: no lookahead or lookbehind. Cannot say "any folder except my own" in one rule | Stable (since v0.15) |
| oxlint `overrides` | Per-glob rule sets ([config reference](https://oxc.rs/docs/guide/usage/linter/config-file-reference)) | One override per folder for "not my sibling" rules | Stable |
| oxlint `import/no-cycle` | Cycles, type imports ignored by default ([docs](https://oxc.rs/docs/guide/usage/linter/rules/import/no-cycle)) | Needs the resolver to understand `#/` and workspace links. Not verified | Stable |
| oxlint `import/no-relative-parent-imports` | Bans `../` ([docs](https://oxc.rs/docs/guide/usage/linter/rules/import/no-relative-parent-imports)) | Blunt: bans all `../` | Since v1.43 |
| oxlint native `no-restricted-paths` / `no-internal-modules` | — | **Not implemented** ([rule list](https://oxc.rs/docs/guide/usage/linter/rules), [source](https://github.com/oxc-project/oxc/blob/main/crates/oxc_linter/src/rules.rs)) | — |
| eslint-plugin-boundaries via oxlint `jsPlugins` | Element types, entry-point (`fileInternalPath`), captured groups (own vs sibling) ([dependencies rule](https://www.jsboundaries.dev/docs/rules/dependencies/)) | Needs an `import/resolver` setting, otherwise rules are skipped without an error. JS plugins are alpha and not under semver ([Oxlint integration guide](https://www.jsboundaries.dev/docs/guides/oxlint-integration/), [oxlint JS plugins](https://oxc.rs/docs/guide/usage/linter/js-plugins)) | Works with plugin 7.x / oxlint 1.88 ([oxc discussion #20245](https://github.com/oxc-project/oxc/discussions/20245)) |
| dependency-cruiser | Resolved-path rules, `$1` group matching for "no peer folders", cycles, type-only deps ([rules reference](https://github.com/sverweij/dependency-cruiser/blob/main/doc/rules-reference.md)) | **Needs TS ≥ 7.1.** With TS 7.0 it acts as if no TS is installed ([FAQ](https://github.com/sverweij/dependency-cruiser/blob/main/doc/faq.md)). 7.1 support shipped in v18.8.0, tested on the 7.1 beta ([releases](https://github.com/sverweij/dependency-cruiser/releases)) | Stable tool, new TS 7 support |
| TS project references | Real separation per `tsconfig` ([handbook](https://www.typescriptlang.org/docs/handbook/project-references.html)) | Needs `composite` and declaration output. Does not fit `noEmit` just-in-time packages. Turborepo advises against it ([Turborepo](https://turborepo.com/docs/guides/tools/typescript)) | Stable |

- [E] Vite+ wants lint config in the **root** `vite.config.ts` `lint` block, with `lint.overrides` per package. Nested lint configs are not applied. ([Vite+: Lint](https://viteplus.dev/guide/lint), [Vite+: Monorepo](https://viteplus.dev/guide/monorepo)) Because the config is JS, override lists can be generated, for example one per feature folder.
- [J] Key insight: oxlint pattern rules work on raw specifiers, and `../` paths make them unreliable. **Ban `../`** (`import/no-relative-parent-imports`) and route all cross-folder imports through `#/<folder>/…`. Then every cross-folder import has a stable, matchable string, and `no-restricted-imports` patterns become a reliable boundary check.

### 2.8 Reference layouts from plugin-based codebases

- **VS Code** [E]: layers with allowed directions. Inside a layer, folders by runtime (`common`/`browser`/`node`). Each contribution has one `*.contribution.ts` entry, one public API file, and private internals. ([VS Code wiki](https://github.com/microsoft/vscode/wiki/Source-Code-Organization)) This maps well to `core` (common), `shell` (browser) and plugins (contributions).
- **Grafana** [E]: a plugin is `src/module.ts` (entry) + `src/plugin.json` (metadata), plus `pkg/` for a Go backend and `tests/`. ([Grafana: Anatomy of a plugin](https://grafana.com/developers/plugin-tools/key-concepts/anatomy-of-a-plugin/)) Same split as our manifest + loaders.
- **Backstage** [E]: one plugin is split into several packages by runtime role. Code goes in the least exposed package that works. ([Backstage architecture](https://github.com/backstage/backstage/blob/master/docs/overview/architecture-overview.md))

## 3. Recommendation for this repo

### 3.1 Rules

| # | Rule | Basis |
|---|---|---|
| R1 | **Concept folders** in `src/`: `src/<concept>/<file>.ts`. No top-level `types/`, `utils/`, `hooks/`, `components/` (except in `ui`, where components are the concept). | [E] React, VS Code, Convex; [J] for the exception |
| R2 | **Top-level files in `src/` are entry points**, and each one is listed in `exports`: `src/index.ts`, `src/testing.ts`. Folders hold the implementation. | [J], from Node `exports` and the "library entry" exception |
| R3 | **No `index.ts` inside folders.** Entry files may re-export; nothing else does. | [E] Vite, Turborepo, Atlassian, TkDodo |
| R4 | **Imports:** same folder → `./x.ts`. Other folder, same package → `#/<folder>/<file>.ts`. Other package → `@studio/<pkg>[/<subpath>]`. **Never `../`.** Always write the `.ts`/`.tsx` extension. | [E] Node/TS 6 `#/`, Turborepo `imports`, Vite explicit extensions; [J] the `../` ban |
| R5 | **Private files:** a file in `<folder>/internal/` may only be imported from its own folder. | [E] VS Code "never reach into internals"; [J] folder name |
| R6 | **Nesting:** at most `src/<concept>/<sub>/<file>` (3 levels under `src`). | [E] React (3–4) |
| R7 | **Colocate** tests (`*.test.ts[x]`), stories (`*.stories.tsx`, M2) and styles (`*.module.css`) next to the source file. Cross-package test helpers live in `@studio/sdk/testing`. | [E] Vitest default, React colocation |
| R8 | **Naming:** kebab-case for all files and folders (`widget-frame.tsx` exports `WidgetFrame`). Exceptions: TanStack route tokens (`$id`, `_layout`, `(group)`, `-local`, `__root`), Convex files (camelCase, because hyphens are not allowed in module paths), generated files. | [E] TS casing, Google, Convex; [J] the choice |
| R9 | **Subpath exports** only for the seams in §2.3. List each one explicitly. No wildcard `./*`. | [E] Node; [J] the list |
| R10 | `"sideEffects": false` in `core`, `dashboard`, `sdk`, plugins. `ui`: `["**/*.css"]`. Module-augmentation files (`extension-points.ts`) are type-only, so this is safe. | [E] Rolldown |
| R11 | **Split a package** only when a second consumer or another runtime needs part of it. Folders first. | [E] Backstage; [J] |

Package `package.json` template [J]:

```json
{
  "exports": { ".": "./src/index.ts" },
  "imports": { "#/*": "./src/*" },
  "sideEffects": false
}
```

Plus `"allowImportingTsExtensions": true` in `tsconfig.base.json` (it already has `noEmit`). [E] TS bundler guide.

### 3.2 Folder trees

All trees are **[J]**. They follow the current types and the module map in `docs/architecture.md`. Only the M1 parts are shown.

**`packages/core`** (pure TS, layer "common")

```
src/
  index.ts                  # entry: contract types + createRuntime
  plugin/
    manifest.ts             # PluginManifest, ActivationEvent, Permission
    plugin-module.ts        # PluginModule, ContributionLoaders, HostContext
    extension-points.ts     # ExtensionPoints map, ContributionKey
  registry/
    registry.ts             # PluginRegistry + createRegistry
    registry.test.ts
    internal/
      dependency-order.ts   # topo sort, cycle detection
  lifecycle/
    activation.ts           # activation events → activate()
    disposable.ts
  services/
    services.ts
    services.test.ts
  events/
    event-bus.ts
    event-bus.test.ts
```

**`packages/dashboard`** (pure TS, domain)

```
src/
  index.ts
  extension-points.ts       # `declare module '@studio/core'` augmentation (one per package)
  document/
    document.ts             # DashboardDocument, sections, DOCUMENT_SCHEMA_VERSION
    document-schema.ts      # Zod schema
    migrate.ts
    migrate.test.ts
  config-schema/
    config-schema.ts        # versioned config schema + migrate contract (was schema.ts)
  widget/
    widget.ts
  data/
    frame.ts                # DataFrame (was data.ts)
    datasource.ts
    query.ts
  variables/
    variables.ts
    interpolate.ts
    interpolate.test.ts
  action/
    action.ts
  roles/
    roles.ts
    roles.test.ts
```

**`packages/sdk`** (the plugin API)

```
src/
  index.ts                  # re-exports contracts + define*
  testing.ts                # entry for ./testing
  extension-points.ts       # section, chartTheme, backend
  define/
    define-plugin.ts
    define-react-widget.tsx
  sections/
    section.ts
  chart-theme/
    chart-theme.ts
  backend/
    backend.ts              # backend extension point (Convex component declaration)
  testing/
    test-plugin.ts
    test-widget.ts
    test-datasource.ts
```

`exports`: `"."`, `"./testing"`.

**`packages/ui`** (tokens, theme, primitives)

```
tokens/
  src/*.tokens.json         # DTCG source (per design-tokens contract)
  generated/                # codegen output, never edited
    tokens.css
    tokens.ts
src/
  index.ts                  # theme, provider, primitives, SemanticTokenName
  theme/
    mantine-theme.ts
    theme-provider.tsx
  tokens/
    semantic-token-name.ts  # types over tokens/generated
  components/
    widget-frame/
      widget-frame.tsx
      widget-frame.module.css
      widget-frame.test.tsx
```

`exports`: `"."`, `"./tokens.css": "./tokens/generated/tokens.css"`. `"sideEffects": ["**/*.css"]`.

**`packages/shell`** (React app frame, one folder per region)

```
src/
  index.ts
  extension-points.ts       # shell.* points
  frame/
    app-frame.tsx
  topnav/
    topnav.tsx
    topnav-contract.ts
  sidebar/
    sidebar.tsx
    nav-tree.ts             # build tree from shell.nav contributions
    nav-tree.test.ts
  context-bar/
    context-bar.tsx
    context-panel-contract.ts
  spotlight/                # M5
  slots/
    slot.tsx
  state/
    shell-state.ts          # reducer (was state.ts)
    shell-state.test.ts
    shell-store.ts          # Zustand binding
```

Split `contracts.ts` into the region folders it describes.

**`packages/convex`** (Convex requires `convex/`)

```
convex/                     # Convex functions dir (default location)
  convex.config.ts          # defineApp; app.use(plugin components)
  schema.ts
  auth.ts                   # Convex Auth v2
  auth.config.ts
  http.ts
  dashboards.ts             # public API, thin
  dashboardHistory.ts
  members.ts
  connections.ts
  datasourceActions.ts      # "use node": server datasources
  model/                    # plain TS helpers (Convex best practice)
    access.ts               # requireRole, …
    dashboards.ts           # revision check, validate with @studio/dashboard
  components/               # local components, if any
  _generated/
src/
  index.ts                  # optional: client-side helpers and types
```

`exports` [J]: `"./api": "./convex/_generated/api.js"`, `"./data-model": "./convex/_generated/dataModel.js"`, `"."` only if `src/` exists. camelCase files inside `convex/` (R8 exception). `convex/tsconfig.json` follows Convex's generated config.

**`apps/web`** (composition root + features)

```
src/
  router.tsx
  routeTree.gen.ts          # generated
  plugins.ts                # build-time plugin list
  routes/                   # thin: params, loaders, compose feature pages
    __root.tsx
    index.tsx
    (auth)/
      sign-in.tsx
    dashboards/
      index.tsx
      $dashboardId.tsx
      $dashboardId.edit.tsx
  features/
    dashboard-editor/
      editor-page.tsx
      editor-store.ts       # Zustand
      editor-store.test.ts
      grid/
        grid-section.tsx
      config-form/
        config-form.tsx     # generated forms from Zod
    dashboard-list/
      dashboard-list-page.tsx
  lib/                      # shared app code (rule 6)
    convex-client.ts
    i18n.ts
```

- Route files import a page from `#/features/<f>/…`. Use `-` prefixed files in `routes/` only for small route-local helpers. [J]
- `features/<a>` never imports `#/features/<b>`. Shared code goes in `lib/`. (Architecture rule 6.)

**A plugin** (`plugins/echarts`)

```
src/
  index.ts                  # definePlugin: manifest + loaders (the only entry)
  manifest.ts               # static, serializable
  line-chart/
    line-chart-widget.tsx   # loaded lazily by the loader
    line-chart-config.ts    # Zod config schema + migrate
    line-chart.test.ts      # runs testWidget
  chart-theme/
    echarts-theme.ts
  plugin.test.ts            # runs testPlugin
convex/                     # only if the plugin has a backend part (open question Q4)
```

### 3.3 Enforcement choice

**Recommended: (b) oxlint via `vp lint`, native rules only, plus what exists today.** [J] It is based on the evidence in §2.7.

| Rule | Check |
|---|---|
| Cross-package rules | `turbo boundaries` + tags (exists) |
| No deep imports | `exports` + pnpm isolation (exists) |
| R4, no `../` | `import/no-relative-parent-imports` |
| R3, no folder barrels | `no-restricted-imports` `patterns`: `regex: "^#/.*/index(\\.tsx?)?$"`, plus a CI check that no `src/*/**/index.ts` exists (`find`, one line) |
| R5, `internal/` | `no-restricted-imports` `patterns`: `group: ["#/*/internal/**"]`. Own-folder access uses `./internal/…` and is not matched |
| Rule 6, features | One `lint.overrides` entry per feature, generated in `vite.config.ts` from `readdirSync('apps/web/src/features')`. Each bans `#/features/*` except its own (negated `group` entry, or listing the other names) |
| No cycles | `import/no-cycle` |
| Layer rules inside `core`/`dashboard` (no React) | `no-restricted-imports` `paths` (`react`, `@mantine/*`, `convex`) in overrides |

Trade-offs:

| Option | For | Against |
|---|---|---|
| **(b) oxlint native** (recommended) | Already in the toolchain (Vite+). Fast. In-editor. No new dependency. Works with TS 7.0 | Specifier-based: depends on R4 (no `../`, `#/` only). Rule 6 needs generated overrides. `#/` resolution in `import/no-cycle` is unverified |
| (b+) add eslint-plugin-boundaries as an oxlint JS plugin | Real element model, own-vs-sibling captures, entry-point rules | JS plugins are alpha and not under semver. Needs resolver config, or rules are skipped without an error |
| (a) dependency-cruiser | Resolved paths, `$1` group matching, best rule language | Does not work with TS 7.0. Needs TS 7.1 (beta). One more tool. ADR-0014 rejects it for now |
| (c) convention only | Zero cost | Agents and auto-imports drift. No CI signal |

Upgrade path: if the generated overrides get unwieldy, or rules need resolved paths, move to (b+), or to (a) once the repo is on TS ≥ 7.1. Either change needs a new ADR (ADR-0014 is accepted).

## 4. Open questions for the owner

1. **Adopt `#/` + no `../` (R4)?** It makes oxlint enforcement work, but it is new syntax: Node 24.14+, TS 6+, esbuild Dec 2025+. Verify in an M1 spike that oxlint `import/no-cycle`, TS 7 auto-import, Vitest and the Convex bundler all resolve `#/…`. If any fails, use a named prefix (`#src/*`) or allow `../` and drop the R5 and rule 6 lint checks.
2. **Kebab-case for React component files?** The recommendation is kebab-case everywhere (case-safe on Windows/macOS). The alternative is PascalCase for `.tsx` components, which is a common community habit.
3. **Lint config location.** Vite+ wants one root `vite.config.ts` `lint` block with overrides. ADR-0019 uses `vp` per package as a dev dependency. Accept a root `vite.config.ts` for lint and format only?
4. **Plugin backend parts.** Should a plugin's Convex component live in the plugin package (`plugins/x/convex/`, exported as `./convex.config.js`) or in `packages/convex/convex/components/x/`? Packaged components need their own codegen and build step ([Convex](https://docs.convex.dev/components/authoring)). That conflicts with "no build step" for just-in-time packages. A Backstage-style split (`plugins/x` + `plugins/x-backend`) is a third option.
5. **Feature code placement in `apps/web`.** Use `features/` + thin routes (recommended), or colocate under `routes/**/-components/`?
6. **Should `src/index.ts` re-export everything?** `sdk` re-exports the full `core`, `dashboard` and `shell` type surface. It is type-only, so there is no runtime cost, but TS loads all of it. Accept it as the plugin API (recommended), or split `sdk` subpaths by audience?
7. **Is `turbo boundaries` (experimental) still enough** once in-package rules exist? If it breaks, the fallback in ADR-0014 (dependency-cruiser) now depends on TS 7.1.

## 5. Sources

**Monorepo, packages, resolution**
- [Turborepo: Structuring a repository](https://turborepo.com/docs/crafting-your-repository/structuring-a-repository)
- [Turborepo: Internal Packages](https://turborepo.com/docs/core-concepts/internal-packages)
- [Turborepo: TypeScript guide](https://turborepo.com/docs/guides/tools/typescript)
- [Turborepo: boundaries](https://turborepo.com/docs/reference/boundaries)
- [pnpm: Workspace](https://pnpm.io/workspaces)
- [pnpm: Motivation](https://pnpm.io/motivation)
- [Node.js: Modules: Packages](https://nodejs.org/api/packages.html)
- [TypeScript 6.0 release notes](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-6-0.html)
- [TypeScript PR #62844: allow `#/` subpath imports](https://github.com/microsoft/TypeScript/pull/62844)
- [TypeScript: Choosing Compiler Options](https://www.typescriptlang.org/docs/handbook/modules/guides/choosing-compiler-options.html)
- [TypeScript: Project References](https://www.typescriptlang.org/docs/handbook/project-references.html)
- [TypeScript wiki: Performance](https://github.com/microsoft/TypeScript/wiki/Performance)
- [TSConfig: forceConsistentCasingInFileNames](https://www.typescriptlang.org/tsconfig/forceConsistentCasingInFileNames.html)
- [esbuild commit 6f8ec15: `#/` subpath imports](https://github.com/evanw/esbuild/commit/6f8ec15b15e70ff29a1966bf7b3bd24f8d6a0f5a)
- [Vite resolve plugin source](https://github.com/vitejs/vite/blob/main/packages/vite/src/node/plugins/resolve.ts)

**Barrels, bundling, performance**
- [Vite: Performance](https://vite.dev/guide/performance)
- [Vite: Dependency Pre-Bundling](https://vite.dev/guide/dep-pre-bundling)
- [Rolldown: Dead Code Elimination](https://rolldown.rs/in-depth/dead-code-elimination)
- [Rolldown: Lazy Barrel Optimization](https://rolldown.rs/in-depth/lazy-barrel-optimization)
- [Vercel: How we optimized package imports in Next.js (2023)](https://vercel.com/blog/how-we-optimized-package-imports-in-next-js)
- [Atlassian: How we achieved 75% faster builds by removing barrel files (2025)](https://www.atlassian.com/blog/how-we-build/faster-builds-when-removing-barrel-files)
- [Marvin Hagemeister: The barrel file debacle (2023)](https://marvinh.dev/blog/speeding-up-javascript-ecosystem-part-7/)
- [TkDodo: Please Stop Using Barrel Files (2024)](https://tkdodo.eu/blog/please-stop-using-barrel-files)
- [Habr: Vite + TS monorepo with subpath imports (2026, community)](https://habr.com/ru/articles/1074190/)

**React, TanStack, testing**
- [React: File Structure (legacy docs)](https://legacy.reactjs.org/docs/faq-structure.html)
- [TanStack Router: File Naming Conventions](https://tanstack.com/router/latest/docs/framework/react/routing/file-naming-conventions)
- [TanStack Router: File-Based Routing](https://tanstack.com/router/latest/docs/framework/react/routing/file-based-routing)
- [TanStack Start: Routing](https://tanstack.com/start/latest/docs/framework/react/guide/routing)
- [TanStack Start: Import Protection](https://tanstack.com/start/latest/docs/framework/react/guide/import-protection)
- [Vitest: include](https://vitest.dev/config/include)
- [Vitest: Test Projects](https://vitest.dev/guide/projects)
- [Bulletproof React: Project Structure (community)](https://github.com/alan2207/bulletproof-react/blob/master/docs/project-structure.md)

**Convex**
- [Convex: convex.json](https://docs.convex.dev/production/project-configuration)
- [Convex: Queries (names)](https://docs.convex.dev/functions/query-functions/)
- [Convex: Runtimes](https://docs.convex.dev/functions/runtimes)
- [Convex: Actions](https://docs.convex.dev/functions/actions)
- [Convex: Best Practices](https://docs.convex.dev/understanding/best-practices/)
- [Convex: Authoring Components](https://docs.convex.dev/components/authoring)
- [Convex: Using Components](https://docs.convex.dev/components/using)
- [Convex: Oxlint](https://docs.convex.dev/linting/oxlint)
- [Convex Turborepo monorepo template](https://github.com/convex/turbo-expo-nextjs-clerk-convex-monorepo)
- [convex-py issue #8 (path component error text)](https://github.com/get-convex/convex-py/issues/8)

**Enforcement**
- [Oxlint: no-restricted-imports](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-restricted-imports.html)
- [Oxlint: import/no-cycle](https://oxc.rs/docs/guide/usage/linter/rules/import/no-cycle)
- [Oxlint: import/no-relative-parent-imports](https://oxc.rs/docs/guide/usage/linter/rules/import/no-relative-parent-imports)
- [Oxlint: Rules](https://oxc.rs/docs/guide/usage/linter/rules)
- [Oxlint: rules.rs (import rules implemented)](https://github.com/oxc-project/oxc/blob/main/crates/oxc_linter/src/rules.rs)
- [Oxlint: Config file reference](https://oxc.rs/docs/guide/usage/linter/config-file-reference)
- [Oxlint: JS Plugins](https://oxc.rs/docs/guide/usage/linter/js-plugins)
- [Oxlint: JS Plugins Alpha (2026-03)](https://oxc.rs/blog/2026-03-11-oxlint-js-plugins-alpha)
- [oxc discussion #20245: JS plugin compatibility](https://github.com/oxc-project/oxc/discussions/20245)
- [Vite+: Lint](https://viteplus.dev/guide/lint)
- [Vite+: Monorepo](https://viteplus.dev/guide/monorepo)
- [JS Boundaries: Oxlint integration](https://www.jsboundaries.dev/docs/guides/oxlint-integration/)
- [JS Boundaries: dependencies rule](https://www.jsboundaries.dev/docs/rules/dependencies/)
- [JS Boundaries: entry-point rule](https://www.jsboundaries.dev/docs/rules/entry-point/)
- [dependency-cruiser: rules reference](https://github.com/sverweij/dependency-cruiser/blob/main/doc/rules-reference.md)
- [dependency-cruiser: FAQ (TS 7)](https://github.com/sverweij/dependency-cruiser/blob/main/doc/faq.md)
- [dependency-cruiser: releases](https://github.com/sverweij/dependency-cruiser/releases)

**Reference codebases, naming**
- [VS Code: Source Code Organization](https://github.com/microsoft/vscode/wiki/Source-Code-Organization)
- [Grafana: Anatomy of a plugin](https://grafana.com/developers/plugin-tools/key-concepts/anatomy-of-a-plugin/)
- [Backstage: Architecture overview](https://github.com/backstage/backstage/blob/master/docs/overview/architecture-overview.md)
- [Backstage: ADR011 Plugin Package Structure](https://backstage.io/docs/architecture-decisions/adrs-adr011/)
- [Google JavaScript Style Guide](https://google.github.io/styleguide/jsguide)
- [Google TypeScript Style Guide](https://google.github.io/styleguide/tsguide.html)
