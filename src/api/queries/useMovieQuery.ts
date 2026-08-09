import { useQuery, type UseQueryResult } from '@tanstack/react-query';

import { useCatalog } from '../ServicesContext';
import type { Movie } from '../types';

export function useMovieQuery(movieId: string): UseQueryResult<Movie> {
  const catalog = useCatalog();
  return useQuery({
    queryKey: ['movie', movieId],
    queryFn: () => catalog.fetchMovie(movieId),
  });
}
