export interface Movie {
  id: string;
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
