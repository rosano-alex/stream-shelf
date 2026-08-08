import type { Movie } from './Movie';

export interface Rail {
  id: string;
  title: string;
  movies: Movie[];
}
