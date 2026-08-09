export * from './types';
export { formatUptime } from './formatUptime';
export { createPerfMonitor } from './createPerfMonitor';

import { createPerfMonitor } from './createPerfMonitor';

/** App-wide monitor instance. */
export const perfMonitor = createPerfMonitor();
