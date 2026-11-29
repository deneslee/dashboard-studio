/**
 * The extension point map. `core` knows no extension points. Other packages add them with
 * declaration merging:
 *
 * ```ts
 * declare module '@studio/core' {
 *   interface ExtensionPoints {
 *     widget: { meta: WidgetMeta; impl: WidgetImpl };
 *   }
 * }
 * ```
 *
 * - `meta` is static and serializable. The app reads it without loading plugin code.
 * - `impl` is the lazy part. The app loads it only when it needs it.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface ExtensionPoints {}

export type ExtensionPointId = keyof ExtensionPoints & string;

/** Every contribution's static part has an id, unique inside its plugin and extension point. */
export interface ContributionMetaBase {
  id: string;
}

export type MetaOf<P extends ExtensionPointId> = ExtensionPoints[P] extends { meta: infer M } ? M : never;
export type ImplOf<P extends ExtensionPointId> = ExtensionPoints[P] extends { impl: infer I } ? I : never;

/** The global id of a contribution: `<pluginId>/<contributionId>`, for example `echarts/line`. */
export type ContributionKey = `${string}/${string}`;

/** What the registry returns for one contribution: its meta, its owner, and a lazy loader. */
export interface ContributionRecord<P extends ExtensionPointId> {
  key: ContributionKey;
  point: P;
  pluginId: string;
  meta: MetaOf<P>;
  /** Activates the owner plugin first, if needed. Retries failed chunk loads. */
  load(): Promise<ImplOf<P>>;
}
