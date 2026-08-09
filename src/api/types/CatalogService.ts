import type { Movie } from './Movie';
import type { Rail } from './Rail';

export interface CatalogService {
  fetchRails(): Promise<Rail[]>;
  fetchMovie(id: string): Promise<Movie>;
}
