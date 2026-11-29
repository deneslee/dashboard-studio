import type { ContributionKey, ContributionRecord, ExtensionPointId } from './extension-points';
import type { ActivationEvent, PluginManifest } from './manifest';
import type { PluginModule } from './plugin';

export type PluginStatus =
  /** Registered, manifest valid, not active yet. */
  | 'registered'
  | 'active'
  /** Turned off in workspace settings (optional plugins only). */
  | 'disabled'
  /** Invalid manifest, missing dependency, incompatible sdk range, or `activate` threw. */
  | 'failed';

export interface PluginState {
  manifest: PluginManifest;
  status: PluginStatus;
  error?: { code: PluginErrorCode; message: string; cause?: unknown };
}

export type PluginErrorCode =
  | 'invalid-manifest'
  | 'duplicate-id'
  | 'missing-dependency'
  | 'dependency-cycle'
  | 'sdk-incompatible'
  | 'activate-failed'
  | 'load-failed';

/**
 * The plugin registry. Rules:
 * - It never throws because of a plugin. A bad plugin gets status `failed`, and the app goes on.
 * - A plugin activates only after all its `dependsOn` plugins are active.
 * - If a dependency fails, its dependents fail with `missing-dependency`.
 */
export interface PluginRegistry {
  register(modules: readonly PluginModule[]): void;
  /** Turns optional plugins off or on (workspace setting). */
  setDisabled(pluginIds: readonly string[]): void;
  plugins(): readonly PluginState[];
  plugin(id: string): PluginState | undefined;
  /** Activates every plugin that listens for this event. */
  fire(event: ActivationEvent): Promise<void>;
  contributions<P extends ExtensionPointId>(point: P): readonly ContributionRecord<P>[];
  contribution<P extends ExtensionPointId>(point: P, key: ContributionKey): ContributionRecord<P> | undefined;
  /** Calls `listener` when plugin states change. Returns an unsubscribe function. */
  subscribe(listener: () => void): () => void;
}
