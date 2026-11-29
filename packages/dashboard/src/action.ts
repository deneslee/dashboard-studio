import type { ContributionMetaBase, Label } from '@studio/core';
import type { Runtime } from './datasource';
import type { Role } from './roles';
import type { ConfigSchema } from './schema';
import type { VariableAccess, VariableValue } from './variables';

/** What starts an action list. */
export type Trigger =
  | { on: 'click' }
  | { on: 'submit' }
  /** A widget event, for example `rowClick` or `pointClick`, declared in the widget meta. */
  | { on: 'widgetEvent'; event: string }
  | { on: 'variableChange'; variable: string };

/** One step: a contribution key and its params. Params may contain `${variable}` and `${event.<field>}`. */
export interface ActionStep {
  action: string;
  params: unknown;
}

/** v1: an ordered list of steps. No branching. A failed step stops the list. */
export interface ActionBinding {
  id: string;
  trigger: Trigger;
  steps: readonly ActionStep[];
}

export interface ActionMeta extends ContributionMetaBase {
  name: Label;
  runtime: Runtime;
  /** Minimum role to run it. Server actions are checked on the server. */
  minRole: Role;
}

export interface ActionContext {
  variables: VariableAccess;
  /** The payload of the widget event that triggered the list, if any. */
  event?: Readonly<Record<string, VariableValue>>;
  dashboardId: string;
  widgetId?: string;
  signal: AbortSignal;
}

export interface ActionResult {
  /** Variables to set after the step. */
  setVariables?: Readonly<Record<string, VariableValue>>;
  /** Query refs (`<widgetId>/<refId>`) or `'all'` to run again. */
  refresh?: readonly string[] | 'all';
  message?: { kind: 'success' | 'error' | 'info'; text: string };
}

export interface ActionImpl<P = unknown> {
  params: ConfigSchema<P>;
  run(params: P, ctx: ActionContext): Promise<ActionResult | void>;
}

/** Built-in actions (plugin `core.actions`): their contribution keys. */
export type BuiltInAction =
  | 'core.actions/setVariable'
  | 'core.actions/refresh'
  | 'core.actions/navigate'
  | 'core.actions/openPanel';
