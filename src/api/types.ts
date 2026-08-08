export interface Movie {
  id: string;
  /** IMDb id (e.g. "tt1074638") — the lookup key for trailer providers. */
  imdbId: string;
  railId: string;
  title: string;
  year: number;
  runtimeMinutes: number;
  certificate: string;
  posterUrl: string;
  /** Streamable trailer/preview clip. */
  previewUrl: string;
  description: string;
}

export interface Rail {
  id: string;
  title: string;
  movies: Movie[];
}

export class CatalogError extends Error {
  readonly retryable = true;

  constructor(message = 'The catalog service is unavailable. Please try again.') {
    super(message);
    this.name = 'CatalogError';
  }
}

export class NotFoundError extends Error {
  readonly retryable = false;

  constructor(id: string) {
    super(`Movie "${id}" was not found in the catalog.`);
    this.name = 'NotFoundError';
  }
}

export interface CatalogService {
  fetchRails(): Promise<Rail[]>;
  fetchMovie(id: string): Promise<Movie>;
}
