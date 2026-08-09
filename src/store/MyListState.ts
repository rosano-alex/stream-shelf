import type { Movie } from '../api/types';

export interface MyListState {
  /** Saved movies, most recently added first. */
  items: Movie[];
  /** False until AsyncStorage has been read on startup. */
  isHydrated: boolean;
  isSaved: (movieId: string) => boolean;
  toggle: (movie: Movie) => void;
  remove: (movieId: string) => void;
}
