import type { ActionImpl, ActionMeta } from './action';
import type { DatasourceImpl, DatasourceMeta } from './datasource';
import type { WidgetImpl, WidgetMeta } from './widget';

declare module '@studio/core' {
  interface ExtensionPoints {
    widget: { meta: WidgetMeta; impl: WidgetImpl };
    datasource: { meta: DatasourceMeta; impl: DatasourceImpl };
    action: { meta: ActionMeta; impl: ActionImpl };
  }

  interface Events {
    'dashboard.loaded': { dashboardId: string };
    'dashboard.saved': { dashboardId: string; revision: number };
    'widget.error': { dashboardId: string; widgetId: string; error: string };
  }
}

export {};
