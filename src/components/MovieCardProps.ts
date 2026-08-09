import type { Movie } from '../api/types';

export interface MovieCardProps {
  movie: Movie;
  onPress: (movie: Movie) => void;
  /** Fired when the card gains D-pad focus; Home uses it to drive the hero. */
  onFocusMovie?: (movie: Movie) => void;
  hasTVPreferredFocus?: boolean;
}
