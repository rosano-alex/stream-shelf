import { useMutation, useQuery, type UseMutationResult, type UseQueryResult } from '@tanstack/react-query';

import { useCatalog, useTrailers } from './ServicesContext';
import type { ResolvedPreview } from './trailers';
import type { Movie, Rail } from './types';

export function useRailsQuery(): UseQueryResult<Rail[]> {
  const catalog = useCatalog();
  return useQuery({
    queryKey: ['rails'],
    queryFn: () => catalog.fetchRails(),
  });
}

export function useMovieQuery(movieId: string): UseQueryResult<Movie> {
  const catalog = useCatalog();
  return useQuery({
    queryKey: ['movie', movieId],
    queryFn: () => catalog.fetchMovie(movieId),
  });
}

export function usePreviewMutation(): UseMutationResult<ResolvedPreview, Error, Movie> {
  const trailers = useTrailers();
  return useMutation({
    mutationFn: (movie: Movie) => trailers.resolvePreview(movie),
  });
}
