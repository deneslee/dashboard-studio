/**
 * Placeholder until codegen (M1). Codegen writes the real union from the DTCG source.
 * App and plugin code may use only these names (no primitives, no raw px or hex).
 */
export type SemanticTokenName =
  | `color.${'surface' | 'surface-container' | 'on-surface' | 'on-surface-variant' | 'primary' | 'on-primary' | 'outline' | 'error' | 'on-error'}`
  | `space.${'inset' | 'stack' | 'inline'}.${'xs' | 'sm' | 'md' | 'lg' | 'xl'}`
  | `radius.${'control' | 'surface' | 'pill'}`
  | `elevation.${'0' | '1' | '2' | '3'}`;
