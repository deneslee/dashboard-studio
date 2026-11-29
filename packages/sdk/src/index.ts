/**
 * `@studio/sdk`: the only API a plugin imports (with `@studio/ui`).
 * It re-exports the contracts of `core`, `dashboard` and `shell`, and adds the React-facing ones.
 */
import './extension-points';

export type * from '@studio/core';
export type * from '@studio/dashboard';
export type * from '@studio/shell';
export type * from './extension-points';
export type { ReactWidgetDefinition } from './define';
export { definePlugin, defineReactWidget } from './define';

/** The sdk version that plugin manifests check with their `sdk` range. */
export const SDK_VERSION = '0.1.0';
