import type { CatalogService } from '../api/catalog';
import { Logger, logger as defaultLogger } from './logger';

/**
 * Decorates a CatalogService with request-lifecycle logging: start, success
 * with duration, and failures logged under the 'network' tag so the debug
 * panel can surface them as network errors.
 */
export function withInstrumentation(
  service: CatalogService,
  { log = defaultLogger, now = Date.now }: { log?: Logger; now?: () => number } = {},
): CatalogService {
  const instrument = async <T>(name: string, call: () => Promise<T>): Promise<T> => {
    const startedAt = now();
    log.debug('catalog', `${name} → request started`);
    try {
      const result = await call();
      log.info('catalog', `${name} succeeded in ${now() - startedAt}ms`);
      return result;
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      log.error('network', `${name} failed after ${now() - startedAt}ms: ${message}`, error);
      throw error;
    }
  };

  return {
    fetchRails: () => instrument('fetchRails', () => service.fetchRails()),
    fetchMovie: (id) => instrument(`fetchMovie(${id})`, () => service.fetchMovie(id)),
  };
}
