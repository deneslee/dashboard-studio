import type { PluginModule } from '@studio/core';
import type { DatasourceImpl, WidgetImpl } from '@studio/dashboard';

/**
 * Conformance kit (`@studio/sdk/testing`). Each plugin runs it in its tests. Implemented in M1.
 *
 * `testPlugin` checks:
 * - The manifest is valid: id, semver, sdk range, unique contribution ids.
 * - Every contribution in `manifest.contributes` has a loader, and every loader has a contribution.
 * - Every config schema has `version >= 1`, and `migrate` exists when `version > 1`.
 */
export declare function testPlugin(module: PluginModule): void;

/** Mounts, updates and unmounts the widget in a test DOM, and checks that it leaves nothing behind. */
export declare function testWidget(impl: WidgetImpl, sample: { config: unknown }): void;

/** Runs a sample query and checks that every frame is valid (`length` matches every field). */
export declare function testDatasource(impl: DatasourceImpl, sample: { spec: unknown }): void;
