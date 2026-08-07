import { useMemo } from 'react';

import type { HttpCatalogServiceOptions } from './HttpCatalogServiceOptions';
import { useServiceBreaker, type ServiceBreakerOptions } from './serviceBreaker';
import { CatalogError, NotFoundError, type CatalogService, type Movie, type Rail } from './types';


// Talks to movie-api (Cloudflare Worker):
//   GET /fetchRail/movies              -> { rails: Rail[] }
//   GET /fetchRail/movies/:railName    -> Rail   (railName: marvel | jamesbond | harrypottery)
// There is no per-movie endpoint, so fetchMovie() resolves from the rails payload.


const DEFAULT_BASE_URL = 'https://rosano-movie-serv.com/';
// const DEFAULT_BASE_URL = 'https://rosano-media-data.com';

export function createHttpCatalogService({
  baseUrl = process.env.EXPO_PUBLIC_CATALOG_API_URL ?? DEFAULT_BASE_URL,
  fetchFn = fetch,
  breaker,
}: HttpCatalogServiceOptions = {}): CatalogService {
  const url = (path: string) => `${baseUrl.replace(/\/+$/, '')}${path}`;

  // With no breaker configured the request runs straight through.
  const guard = <T>(operation: () => Promise<T>): Promise<T> =>
    breaker ? breaker.run(operation) : operation();

  const loadRails = async (): Promise<Rail[]> => {
    let response: Response;
    try {
      response = await fetchFn(url('/fetchRail/movies'));
    } catch {
      throw new CatalogError();
    }
    if (!response.ok) {
      throw new CatalogError();
    }
    const payload = (await response.json()) as { rails?: Rail[] };
    if (!Array.isArray(payload?.rails)) {
      throw new CatalogError();
    }
    return payload.rails;
  };

  return {
    fetchRails(): Promise<Rail[]> {
      return guard(loadRails);
    },

    fetchMovie(id: string): Promise<Movie> {
      return guard(async () => {
        // The API has no per-movie endpoint; resolve from the full catalog.
        const rails = await loadRails();
        const movie = rails.flatMap((rail) => rail.movies).find((m) => m.id === id);
        if (!movie) {
          throw new NotFoundError(id);
        }
        return movie;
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
