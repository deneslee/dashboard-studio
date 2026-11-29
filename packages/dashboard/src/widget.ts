import type { ContributionMetaBase, Label } from '@studio/core';
import type { DataFrame } from './data';
import type { ConfigSchema } from './schema';
import type { VariableAccess, VariableValue } from './variables';

export interface GridSize {
  w: number;
  h: number;
}

export interface WidgetMeta extends ContributionMetaBase {
  name: Label;
  /** One sentence for the widget palette. */
  description: Label;
  /** Icon name from the `ui` icon set. */
  icon: string;
  category: 'chart' | 'table' | 'stat' | 'input' | 'text' | 'media' | 'other';
  /** Size in `lg` grid cells when added from the palette. */
  defaultSize: GridSize;
  minSize?: GridSize;
  /** How many queries it takes. `0` for inputs and text widgets. */
  queries: { min: number; max: number };
  /** Datasource keys it accepts, or `'any'`. */
  acceptsDatasources: 'any' | readonly string[];
  /** Events it can emit for action triggers, with their payload fields. */
  events?: Readonly<Record<string, readonly string[]>>;
  /** It writes variables (inputs, selections). */
  writesVariables?: boolean;
}

export type QueryStatus = 'idle' | 'loading' | 'success' | 'error';

/** What the host gives a widget instance on mount and on each update. */
export interface WidgetContext<C = unknown> {
  instanceId: string;
  config: C;
  /** One entry per query, by `refId`. */
  data: Readonly<Record<string, { status: QueryStatus; frames: readonly DataFrame[]; error?: string }>>;
  variables: VariableAccess;
  /** Emit an event declared in `meta.events`. The host runs the bound actions. */
  emit(event: string, payload: Readonly<Record<string, VariableValue>>): void;
  size: { width: number; height: number };
  theme: ThemeSnapshot;
  timeZone: string;
  locale: string;
  mode: 'view' | 'edit';
}

/** Theme values as resolved CSS values. `sdk` narrows `tokens` to the generated token names. */
export interface ThemeSnapshot {
  colorScheme: 'light' | 'dark';
  tokens: Readonly<Record<string, string>>;
}

/** The imperative render contract. Any library can implement it. */
export interface WidgetView<C = unknown> {
  update(ctx: WidgetContext<C>): void;
  unmount(): void;
}

export interface WidgetImpl<C = unknown> {
  config: ConfigSchema<C>;
  mount(element: HTMLElement, ctx: WidgetContext<C>): WidgetView<C>;
}
