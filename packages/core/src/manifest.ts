import type { ExtensionPointId, MetaOf } from './extension-points';

/** Lowercase, dot or dash separated, for example `echarts` or `data.static`. */
export type PluginId = string;

/** A permission a plugin asks for, as `<area>:<action>`, for example `network:fetch` or `secrets:read`. Declared in v1, enforced later. */
export type Permission = `${string}:${string}`;

/**
 * When the runtime activates a plugin:
 * - `onStartup`: when the app starts.
 * - `on<Point>:<contributionId>`: when the app first needs that contribution, for example `onWidget:line`.
 * - `onRoute:<path>`: when the user opens a route.
 * - `onService:<serviceId>`: when someone first asks for a service the plugin provides.
 */
export type ActivationEvent = 'onStartup' | `on${string}:${string}`;

/** A label: a plain string, or a Paraglide message function (so it follows the current locale). */
export type Label = string | (() => string);

/**
 * The static part of a plugin. It must stay serializable, apart from `Label` functions,
 * so a sandbox can read it later without running plugin code.
 */
export interface PluginManifest {
  id: PluginId;
  /** Semver of the plugin. */
  version: string;
  /** Semver range of `@studio/sdk` the plugin supports. */
  sdk: string;
  name: Label;
  description?: Label;
  /** Optional plugins can be turned off in workspace settings. Built-ins cannot. */
  optional?: boolean;
  /** Other plugins this plugin needs, with semver ranges. */
  dependsOn?: Readonly<Record<PluginId, string>>;
  permissions?: readonly Permission[];
  activationEvents?: readonly ActivationEvent[];
  /** Services this plugin provides (ids from the `Services` map). */
  provides?: readonly string[];
  contributes: { readonly [P in ExtensionPointId]?: readonly MetaOf<P>[] };
}
