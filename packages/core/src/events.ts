import type { Disposable } from './disposable';

/**
 * The event map: fire-and-forget, typed. Packages add events with declaration merging.
 * Use events for lifecycle and system facts. Use variables for dashboard state, and
 * services when you need an answer.
 */
export interface Events {
  'plugin.activated': { pluginId: string };
  'plugin.failed': { pluginId: string; error: unknown };
}

export type EventType = keyof Events & string;

export interface EventBus {
  emit<K extends EventType>(type: K, payload: Events[K]): void;
  /** A handler that throws is logged and does not stop other handlers. */
  on<K extends EventType>(type: K, handler: (payload: Events[K]) => void): Disposable;
}
