import type { ContributionMetaBase, Label } from '@studio/core';
import type { ComponentType } from 'react';

/** Glob-like route match, for example `/dashboards/*`. `*` matches one segment, `**` any. */
export type RoutePattern = string;

export interface NavNodeMeta extends ContributionMetaBase {
  label: Label;
  icon?: string;
  /** Route path. A node without `href` is a group. */
  href?: string;
  /** Contribution key of the parent node. Without it, the node is a top-level area. */
  parent?: string;
  /** Lower first. Default 100. */
  order?: number;
}

export interface ContextPanelMeta extends ContributionMetaBase {
  title: Label;
  icon: string;
  /** Routes where the tab shows. Default: all. */
  when?: readonly RoutePattern[];
  order?: number;
}

export interface ContextPanelImpl {
  Component: ComponentType<{ route: string; params: Readonly<Record<string, string>> }>;
}

export type SpotlightMeta = ContributionMetaBase &
  (
    | { kind: 'command'; title: Label; keywords?: readonly string[]; group?: Label; icon?: string }
    | { kind: 'searchProvider'; title: Label; minQueryLength?: number }
  );

export interface SpotlightHit {
  id: string;
  title: string;
  description?: string;
  icon?: string;
  href?: string;
}

export interface SpotlightImpl {
  /** Commands: run on select. */
  run?(): void | Promise<void>;
  /** Search providers: return hits for a query. */
  search?(query: string, signal: AbortSignal): Promise<readonly SpotlightHit[]>;
}

export interface HeaderActionMeta extends ContributionMetaBase {
  label: Label;
  icon: string;
  placement: 'page' | 'dashboard' | 'widget.menu';
  when?: readonly RoutePattern[];
}

export interface HeaderActionImpl {
  run(ctx: { route: string; dashboardId?: string; widgetId?: string }): void | Promise<void>;
}

export interface TopnavItemMeta extends ContributionMetaBase {
  position: 'start' | 'end';
  order?: number;
}

export interface SettingsPageMeta extends ContributionMetaBase {
  title: Label;
  group: 'workspace' | 'user' | 'plugins';
  icon?: string;
  minRole?: 'owner' | 'editor' | 'viewer';
}

export interface ComponentImpl {
  Component: ComponentType;
}

/** Starter-level services. */
export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: 'owner' | 'editor' | 'viewer';
}

export interface AuthService {
  user(): AuthUser | null;
  subscribe(listener: () => void): () => void;
  signOut(): Promise<void>;
}

export interface NotifyService {
  show(n: { kind: 'success' | 'error' | 'info' | 'warning'; title?: string; message: string }): void;
}

export interface NavigationService {
  navigate(href: string): void;
  currentRoute(): string;
}

declare module '@studio/core' {
  interface ExtensionPoints {
    'shell.nav': { meta: NavNodeMeta; impl: null };
    'shell.contextPanel': { meta: ContextPanelMeta; impl: ContextPanelImpl };
    'shell.spotlight': { meta: SpotlightMeta; impl: SpotlightImpl };
    'shell.headerAction': { meta: HeaderActionMeta; impl: HeaderActionImpl };
    'shell.topnav': { meta: TopnavItemMeta; impl: ComponentImpl };
    'settings.page': { meta: SettingsPageMeta; impl: ComponentImpl };
  }

  interface Services {
    auth: AuthService;
    notify: NotifyService;
    navigation: NavigationService;
  }

  interface Events {
    'route.changed': { route: string };
  }
}
