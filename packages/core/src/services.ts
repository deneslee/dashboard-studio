import type { Disposable } from './disposable';

/**
 * The service map: typed request/response APIs, registered by id. Packages add services
 * with declaration merging, for example `notify: NotifyService`.
 *
 * Rules:
 * - A service id is stable. A breaking change gets a new id (`search.v2`).
 * - One provider per id. A second provider fails at registration.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface Services {}

export type ServiceId = keyof Services & string;

export interface ServiceRegistry {
  /** The service, or `undefined` when no plugin provides it. Activates the provider if needed. */
  get<K extends ServiceId>(id: K): Promise<Services[K] | undefined>;
  /** The service. Rejects when no plugin provides it. */
  require<K extends ServiceId>(id: K): Promise<Services[K]>;
  /** Called by the provider plugin during `activate`. */
  provide<K extends ServiceId>(id: K, impl: Services[K]): Disposable;
}
