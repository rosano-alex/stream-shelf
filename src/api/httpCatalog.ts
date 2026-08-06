import type { HttpCatalogServiceOptions } from './HttpCatalogServiceOptions';
import { CatalogError, NotFoundError, type CatalogService, type Movie, type Rail } from './types';


// Talks to stream-shelf-server -  serves GET /rails and GET /movies/:id (with trailers hosted in S3)


const DEFAULT_BASE_URL = 'http://3.18.108.206:4000';

export function createHttpCatalogService({
  baseUrl = process.env.EXPO_PUBLIC_CATALOG_API_URL ?? DEFAULT_BASE_URL,
  fetchFn = fetch,
}: HttpCatalogServiceOptions = {}): CatalogService {
  const url = (path: string) => `${baseUrl.replace(/\/+$/, '')}${path}`;

  return {
    async fetchRails(): Promise<Rail[]> {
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
    },

    async fetchMovie(id: string): Promise<Movie> {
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
    },
  };
}

/** Default instance used by the app at runtime. */
export const httpCatalog = createHttpCatalogService();
