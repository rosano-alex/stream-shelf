import { useMemo } from 'react';

import type { HttpCatalogServiceOptions } from './HttpCatalogServiceOptions';
import { useServiceBreaker, type ServiceBreakerOptions } from './serviceBreaker';
import { CatalogError, NotFoundError, type CatalogService, type Movie, type Rail } from './types';


// Talks to stream-shelf-server -  serves GET /rails and GET /movies/:id (with trailers hosted in S3)


const DEFAULT_BASE_URL = 'http://3.18.108.206:4000';

export function createHttpCatalogService({
  baseUrl = process.env.EXPO_PUBLIC_CATALOG_API_URL ?? DEFAULT_BASE_URL,
  fetchFn = fetch,
  breaker,
}: HttpCatalogServiceOptions = {}): CatalogService {
  const url = (path: string) => `${baseUrl.replace(/\/+$/, '')}${path}`;

  // With no breaker configured the request runs straight through.
  const guard = <T>(operation: () => Promise<T>): Promise<T> =>
    breaker ? breaker.run(operation) : operation();

  return {
    fetchRails(): Promise<Rail[]> {
      return guard(async () => {
        let response: Response;
        try {
          response = await fetchFn(url('/rails'));
        } catch {
          throw new CatalogError();
        }
        if (!response.ok) {
          throw new CatalogError();
        }
        return (await response.json()) as Rail[];
      });
    },

    fetchMovie(id: string): Promise<Movie> {
      return guard(async () => {
        let response: Response;
        try {
          response = await fetchFn(url(`/movies/${encodeURIComponent(id)}`));
        } catch {
          throw new CatalogError();
        }
        if (response.status === 404) {
          throw new NotFoundError(id);
        }
        if (!response.ok) {
          throw new CatalogError();
        }
        return (await response.json()) as Movie;
      });
    },
  };
}

/**
// addeing in service breaker
 */
export function useHttpCatalog({
  baseUrl,
  fetchFn,
  ...breakerOptions
}: Omit<HttpCatalogServiceOptions, 'breaker'> & ServiceBreakerOptions = { enabled: true, failureRate: 0.1, minDelayMs: 300, maxDelayMs: 2000 }): CatalogService {
  const breaker = useServiceBreaker(breakerOptions);

  return useMemo(
    () => createHttpCatalogService({ baseUrl, fetchFn, breaker }),
    [baseUrl, fetchFn, breaker],
  );
}

/** Default instance used by the app at runtime. */
export const httpCatalog = createHttpCatalogService();
