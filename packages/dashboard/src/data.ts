/**
 * Columnar data: the only shape a datasource gives to a widget. Ported from
 * mantine-dashboard-builder (`src/core/data/DataFrame.ts`), which trimmed Grafana's DataFrame.
 */
export type FieldType = 'time' | 'number' | 'string' | 'boolean' | 'json';

export interface FieldConfig {
  /** Display name. Without it, the field name shows. */
  label?: string;
  /** Unit shown with the values, for example `€` or `ms`. */
  unit?: string;
}

/** One column. `time` values are epoch milliseconds. Missing values are `null`. */
export interface Field<T = unknown> {
  name: string;
  type: FieldType;
  values: (T | null)[];
  config?: FieldConfig;
}

/** `length` is the number of rows. Every field has exactly `length` values. */
export interface DataFrame {
  name?: string;
  length: number;
  fields: Field[];
}

/** A time range as written in the document and URL: `now`, `now-24h`, `now/d`, or an ISO date. */
export interface TimeRange {
  from: string;
  to: string;
}

/** A time range resolved to absolute times when a query runs. */
export interface ResolvedRange {
  from: Date;
  to: Date;
}
