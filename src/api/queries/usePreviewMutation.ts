import { useMutation, type UseMutationResult } from '@tanstack/react-query';

import { useTrailers } from '../ServicesContext';
import type { ResolvedPreview } from '../trailers';
import type { Movie } from '../types';

export function usePreviewMutation(): UseMutationResult<ResolvedPreview, Error, Movie> {
  const trailers = useTrailers();
  return useMutation({
    mutationFn: (movie: Movie) => trailers.resolvePreview(movie),
  });
}
