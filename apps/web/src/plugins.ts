import type { PluginModule } from '@studio/sdk';
import dataStatic from '@studio/plugin-data-static';
import echarts from '@studio/plugin-echarts';

/**
 * The composition root's plugin list (build-time). Order does not matter: `core` sorts by `dependsOn`.
 * Built-in plugins (`core.sections`, `core.actions`, `core.nav`) are added in M1.
 */
export const plugins: readonly PluginModule[] = [echarts, dataStatic];
