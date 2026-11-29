import type { z } from 'zod';

/**
 * Every configurable type (widget, section, datasource query, action params) owns a Zod 4 schema
 * and a config version. The editor generates a form from the schema (`z.toJSONSchema`).
 */
export interface ConfigSchema<C> {
  /** Zod 4 schema. Use `.meta({ title, description, ui })` for form hints. */
  schema: z.ZodType<C>;
  /** Current config version. Starts at 1. Bump it on every breaking change. */
  version: number;
  /**
   * Turns a config of an older version into the current one. Runs before parsing.
   * Required when `version > 1`.
   */
  migrate?(fromVersion: number, config: unknown): unknown;
}

/** Form hints read from `.meta({ ui })`. The generated form uses them. */
export interface UiHints {
  widget?: 'text' | 'textarea' | 'number' | 'switch' | 'select' | 'color' | 'code' | 'variable' | 'query';
  group?: string;
  order?: number;
  /** Hide the field unless another field has a value, for example `{ field: 'mode', equals: 'stacked' }`. */
  visibleWhen?: { field: string; equals: unknown };
}
