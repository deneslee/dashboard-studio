import type { ActionBinding } from './action';
import type { Query } from './datasource';
import type { TimeRange } from './data';
import type { VariableDef } from './variables';

export const DOCUMENT_SCHEMA_VERSION = 1;

/** A reference to a contributed type, with the config version the stored config has. */
export interface TypeRef {
  /** Contribution key, for example `echarts/line` or `core.sections/grid`. */
  type: string;
  configVersion: number;
}

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export type Breakpoint = 'lg' | 'md' | 'sm' | 'xs';

export interface WidgetInstance extends TypeRef {
  id: string;
  title?: string;
  config: unknown;
  queries: readonly Query[];
  actions: readonly ActionBinding[];
  /** Its own time range. Without it, the dashboard range applies. */
  timeRange?: TimeRange;
}

export interface GridItem {
  widget: WidgetInstance;
  /** The stored layout. Smaller breakpoints are derived. */
  lg: Rect;
  /** Later: per-breakpoint overrides. */
  overrides?: Partial<Record<Exclude<Breakpoint, 'lg'>, Rect>>;
}

/**
 * A section node. What it may hold depends on its type's `accepts`:
 * - `sections`: tabs, collapsible.
 * - `widgets`: grid.
 * - `none`: header, text.
 * Maximum nesting depth: 2.
 */
export interface SectionNode extends TypeRef {
  id: string;
  title?: string;
  config: unknown;
  children?: readonly SectionNode[];
  items?: readonly GridItem[];
}

/** One dashboard. Stored as one Convex document (max 1 MiB). */
export interface DashboardDocument {
  schemaVersion: typeof DOCUMENT_SCHEMA_VERSION;
  title: string;
  description?: string;
  timeZone: string;
  timeRange?: TimeRange;
  variables: readonly VariableDef[];
  sections: readonly SectionNode[];
}

/** Metadata stored next to the document, not inside it. */
export interface DashboardRecord {
  id: string;
  workspaceId: string;
  /** Increments on each save. A save with an old revision fails (optimistic concurrency). */
  revision: number;
  updatedAt: number;
  updatedBy: string;
  document: DashboardDocument;
}
