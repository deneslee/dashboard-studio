import type { Disposable, DisposableStore } from './disposable';
import type { EventBus } from './events';
import type { ExtensionPointId, ImplOf } from './extension-points';
import type { PluginManifest } from './manifest';
import type { ServiceRegistry } from './services';

export interface Logger {
  debug(message: string, data?: unknown): void;
  info(message: string, data?: unknown): void;
  warn(message: string, data?: unknown): void;
  error(message: string, data?: unknown): void;
}

/** What a plugin receives in `activate`. It is the plugin's only way to reach the host. */
export interface HostContext {
  plugin: { id: string; version: string };
  services: ServiceRegistry;
  events: EventBus;
  log: Logger;
  /** Everything added here is disposed when the plugin deactivates. */
  subscriptions: DisposableStore;
}

/** Lazy loaders, one per contribution in the manifest: `point → contributionId → loader`. */
export type ContributionLoaders = {
  readonly [P in ExtensionPointId]?: Readonly<Record<string, () => Promise<ImplOf<P>>>>;
};

/** What a plugin package exports by default. */
export interface PluginModule {
  manifest: PluginManifest;
  /** Runs once, on the first activation event. Register services and subscriptions here. */
  activate?(host: HostContext): void | Disposable | Promise<void | Disposable>;
  deactivate?(): void | Promise<void>;
  contributions: ContributionLoaders;
}
