import type { PluginModule } from '@studio/core';
import type { ConfigSchema, WidgetContext, WidgetImpl } from '@studio/dashboard';
import type { ComponentType } from 'react';

/** Identity helper that type-checks a plugin module. */
export function definePlugin<const M extends PluginModule>(module: M): M {
  return module;
}

export interface ReactWidgetDefinition<C> {
  config: ConfigSchema<C>;
  Component: ComponentType<WidgetContext<C>>;
}

/**
 * Wraps a React component in the imperative widget contract (`mount / update / unmount`).
 * Implemented in M1 with a React root per widget instance.
 */
export declare function defineReactWidget<C>(definition: ReactWidgetDefinition<C>): WidgetImpl<C>;
