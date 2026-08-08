import type { CatalogService } from '../api/types';
import { logger as defaultLogger, type Logger } from './logger';
import { perfMonitor as defaultPerfMonitor, type PerfMonitor } from './performance';

/**
 * Decorates a CatalogService with request-lifecycle logging and performance
 * metrics: start, success with duration, and failures logged under the
 * 'network' tag so the debug panel can surface them as network errors.
 */
export function withInstrumentation(
  service: CatalogService,
  {
    log = defaultLogger,
    perf = defaultPerfMonitor,
    now = Date.now,
  }: { log?: Logger; perf?: PerfMonitor; now?: () => number } = {},
): CatalogService {
  const instrument = async <T>(name: string, call: () => Promise<T>): Promise<T> => {
    const startedAt = now();
    log.debug('catalog', `${name} → request started`);
    try {
      const result = await call();
      const durationMs = now() - startedAt;
      perf.recordRequest(durationMs, true);
      log.info('catalog', `${name} succeeded in ${durationMs}ms`);
      return result;
    } catch (error) {
      const durationMs = now() - startedAt;
      const message = error instanceof Error ? error.message : String(error);
      perf.recordRequest(durationMs, false);
      log.error('network', `${name} failed after ${durationMs}ms: ${message}`, error);
      throw error;
    }
  };

  return {
    fetchRails: () => instrument('fetchRails', () => service.fetchRails()),
    fetchMovie: (id) => instrument(`fetchMovie(${id})`, () => service.fetchMovie(id)),
  };
}
