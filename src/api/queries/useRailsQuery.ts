import { useQuery, type UseQueryResult } from '@tanstack/react-query';

import { useCatalog } from '../ServicesContext';
import type { Rail } from '../types';

export function useRailsQuery(): UseQueryResult<Rail[]> {
  const catalog = useCatalog();
  return useQuery({
    queryKey: ['rails'],
    queryFn: () => catalog.fetchRails(),
  });
}
