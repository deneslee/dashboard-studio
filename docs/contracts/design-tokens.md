# Contract: design tokens

**Source:** `packages/ui/tokens/src/*.tokens.json` (DTCG 2025.10, added in M1). **Output:** `packages/ui/tokens/generated/*` (never edit by hand).

## Layers

| Layer | Example | Who may use it |
|---|---|---|
| **Primitive** | `color.blue.6`, `size.4` | Only semantic tokens (inside `ui`) |
| **Semantic** | `color.surface`, `color.on-surface`, `space.inset.md`, `radius.surface` | App and plugin code |
| **Component** | Mantine component defaults (`Button` radius = `radius.control`) | Only the Mantine theme (inside `ui`) |

## Naming

- Colors follow the Material 3 role pattern: `surface`, `surface-container`, `on-surface`, `on-surface-variant`, `primary`, `on-primary`, `outline`, `error`, `on-error`, and so on.
- Spacing: `space.inset.*` (padding), `space.stack.*` (vertical gap), `space.inline.*` (horizontal gap). Sizes: `xs`–`xl`.
- Radius: `radius.control`, `radius.surface`, `radius.pill`.
- Elevation: `elevation.0`–`elevation.3`.
- Primitive color scales have 10 steps, so the Mantine theme works natively.

## Modes (DTCG Resolver)

| Modifier | Values | Runtime switch |
|---|---|---|
| Color scheme | `light`, `dark` | `data-color-scheme` attribute |
| Density | `comfortable`, `compact` | `data-density` attribute |
| Accent | predefined scales | Mantine `primaryColor` |

Dynamic tokens (for example spacing in compact density) are CSS variables per mode. JS never computes token values at runtime.

## Codegen

- Use Terrazzo for the DTCG Resolver. A local build verified the light/comfortable and dark/compact CSS permutations. [M1 UI research](../milestones/M1-slice/research/ui-foundation.md)
- Outputs: CSS variables, a TS union of semantic names (`SemanticTokenName`), and the Mantine theme object.
- `chartTheme` contributions map semantic values to chart themes.

## Rules

- Props such as `radius`, `padding` and `gap` accept semantic names only.
- A lint rule blocks raw px, rem and hex values outside `packages/ui`.
- Tokens are not copied from mantine-dashboard-builder.
