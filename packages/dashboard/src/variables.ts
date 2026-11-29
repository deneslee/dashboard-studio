import type { TimeRange } from './data';

/**
 * Variables are the only dashboard state channel:
 * - Input widgets write variables.
 * - Widgets publish selections as variables.
 * - Queries and action params read variables with `${name}`.
 * - Widgets never send events to other widgets.
 */
export type VariableType = 'string' | 'number' | 'boolean' | 'date' | 'timeRange' | 'list' | 'json';

export type VariableValue = string | number | boolean | null | TimeRange | readonly VariableValue[] | { readonly [k: string]: VariableValue };

export type VariableScope = { kind: 'dashboard' } | { kind: 'section'; sectionId: string };

export interface VariableDef {
  /** Unique inside its scope. Letters, digits and `_`. Used as `${name}`. */
  name: string;
  type: VariableType;
  label?: string;
  default: VariableValue;
  scope: VariableScope;
  /** Keep the value in the URL query (`?var-<name>=`). Default `true` for dashboard scope. */
  syncToUrl?: boolean;
}

export type ResolvedVariables = Readonly<Record<string, VariableValue>>;

/** Read and write access to variables, as the host gives it to widgets and actions. */
export interface VariableAccess {
  get(name: string): VariableValue | undefined;
  all(): ResolvedVariables;
  /** Fails silently (logged) when the variable is not defined or the type does not match. */
  set(name: string, value: VariableValue): void;
  subscribe(names: readonly string[], listener: () => void): () => void;
}
