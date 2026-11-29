import type { ContributionMetaBase, Label } from '@studio/core';
import type { DataFrame, ResolvedRange, TimeRange } from './data';
import type { Role } from './roles';
import type { ConfigSchema } from './schema';
import type { ResolvedVariables } from './variables';

/**
 * Where a datasource runs:
 * - `browser`: in the client. Only for public or same-origin sources. No secrets.
 * - `server`: in a Convex Node action. Secrets stay on the server.
 */
export type Runtime = 'browser' | 'server';

/** A query in a widget: which datasource instance to ask, and what to ask it. */
export interface Query {
  /** Stable id inside the widget (`A`, `B`). */
  refId: string;
  /** A built-in datasource key (`data.static/static`) or a connection id (`conn_…`). */
  datasource: string;
  /** Checked by the datasource's query schema. Strings may contain `${variable}`. */
  spec: unknown;
}

export interface QueryContext {
  variables: ResolvedVariables;
  timeZone: string;
  /** Present when the dashboard or widget has a time range and the datasource is time-aware. */
  range?: { raw: TimeRange; resolved: ResolvedRange };
}

export interface DatasourceMeta extends ContributionMetaBase {
  name: Label;
  description?: Label;
  runtime: Runtime;
  /** Results depend on the time range, so the range is part of the cache key. */
  isTimeAware: boolean;
  /** Needs a connection (settings and secrets) before it works. */
  needsConnection: boolean;
}

export interface Mutation<P = unknown> {
  params: ConfigSchema<P>;
  /** Minimum role to run it. The server checks it. */
  minRole: Role;
  run(params: P, ctx: QueryContext, signal?: AbortSignal): Promise<{ affected?: number }>;
}

export interface DatasourceImpl<Spec = unknown, Settings = unknown> {
  query: ConfigSchema<Spec>;
  /** Connection settings (not secrets). Present when `needsConnection`. */
  settings?: ConfigSchema<Settings>;
  /** One query's frames: usually one. Rejects with an `AppError`. Honours `signal`. */
  run(spec: Spec, ctx: QueryContext, signal?: AbortSignal): Promise<DataFrame[]>;
  /** Write-back. Server runtime only. */
  mutations?: Readonly<Record<string, Mutation>>;
}
