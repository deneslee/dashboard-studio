import type { ContributionMetaBase, Label } from '@studio/core';
import type { ConfigSchema, ThemeSnapshot } from '@studio/dashboard';
import type { ComponentType, ReactNode } from 'react';

/** Layout section types. Sections are React in v1 (they render other sections and grids). */
export interface SectionMeta extends ContributionMetaBase {
  name: Label;
  icon: string;
  /** What the section holds. Maximum nesting depth is 2. */
  accepts: 'sections' | 'widgets' | 'none';
}

export interface SectionProps<C = unknown> {
  sectionId: string;
  config: C;
  title?: string;
  /** Rendered children (`accepts: 'sections'`), one per child section, in order. */
  children: readonly { id: string; title?: string; node: ReactNode }[];
  /** The rendered grid (`accepts: 'widgets'`). */
  grid?: ReactNode;
  mode: 'view' | 'edit';
}

export interface SectionImpl<C = unknown> {
  config: ConfigSchema<C>;
  Component: ComponentType<SectionProps<C>>;
}

export interface ChartThemeMeta extends ContributionMetaBase {
  /** The chart library, for example `echarts` or `recharts`. */
  library: string;
}

export interface ChartThemeImpl {
  /** Builds the library's theme object from the current semantic token values. */
  toTheme(theme: ThemeSnapshot): unknown;
}

/** A Convex component a plugin needs. Wired at build time in `convex.config.ts`; declared here for checks and docs. */
export interface BackendMeta extends ContributionMetaBase {
  /** npm package or local path of the Convex component. */
  component: string;
  description: Label;
}

declare module '@studio/core' {
  interface ExtensionPoints {
    section: { meta: SectionMeta; impl: SectionImpl };
    chartTheme: { meta: ChartThemeMeta; impl: ChartThemeImpl };
    backend: { meta: BackendMeta; impl: null };
  }
}
