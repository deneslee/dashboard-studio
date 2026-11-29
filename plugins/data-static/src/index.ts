import { definePlugin } from '@studio/sdk';

const notYet = () => Promise.reject(new Error('Implemented in M1'));

/** Static data: JSON or CSV kept in the query spec. Browser runtime, no connection. */
export default definePlugin({
  manifest: {
    id: 'data.static',
    version: '0.1.0',
    sdk: '^0.1.0',
    name: 'Static data',
    activationEvents: ['onDatasource:static'],
    contributes: {
      datasource: [
        {
          id: 'static',
          name: 'Static data',
          description: 'JSON or CSV kept in the dashboard.',
          runtime: 'browser',
          isTimeAware: false,
          needsConnection: false,
        },
      ],
    },
  },
  contributions: {
    datasource: { static: notYet },
  },
});
