import { QueryClient } from '@tanstack/react-query';

/**
 * Retries are disabled: CatalogError/NotFoundError already surface through
 * the screens' own error + "Try Again" UI, so a query-level retry would just
 * delay that state without the user asking for it.
 */
export function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        refetchOnWindowFocus: false,
        refetchOnReconnect: false,
      },
    },
  });
}

/** Default instance used by the app at runtime. */
export const queryClient = createQueryClient();
