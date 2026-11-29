import { definePlugin } from '@studio/sdk';

const notYet = () => Promise.reject(new Error('Implemented in M1'));

/** Example manifest. It shows the contract shape and keeps the contract types honest in CI. */
export default definePlugin({
  manifest: {
    id: 'echarts',
    version: '0.1.0',
    sdk: '^0.1.0',
    name: 'ECharts',
    description: 'Charts rendered with Apache ECharts.',
    activationEvents: ['onWidget:line', 'onChartTheme:theme'],
    contributes: {
      widget: [
        {
          id: 'line',
          name: 'Line chart',
          description: 'Values over time, one line per series.',
          icon: 'chart-line',
          category: 'chart',
          defaultSize: { w: 6, h: 4 },
          minSize: { w: 3, h: 2 },
          queries: { min: 1, max: 4 },
          acceptsDatasources: 'any',
          events: { pointClick: ['series', 'time', 'value'] },
        },
      ],
      chartTheme: [{ id: 'theme', library: 'echarts' }],
    },
  },
  contributions: {
    widget: { line: notYet },
    chartTheme: { theme: notYet },
  },
});
