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
