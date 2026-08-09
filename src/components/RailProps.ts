import type { Movie, Rail as RailModel } from '../api/types';

export interface RailProps {
  rail: RailModel;
  onSelectMovie: (movie: Movie) => void;
  onFocusMovie?: (movie: Movie) => void;
  /** Give the very first card initial focus (first rail on Home). */
  hasTVPreferredFocus?: boolean;
}
