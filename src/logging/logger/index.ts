export * from './types';
export { formatLogTime } from './formatLogTime';
export { createLogger } from './createLogger';

import { createLogger } from './createLogger';

/** App-wide logger instance. */
export const logger = createLogger();
