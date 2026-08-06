import React, { createContext, useContext, useMemo } from 'react';

import { withInstrumentation } from '../logging/instrumentedCatalog';
import { httpCatalog, useHttpCatalog } from './httpCatalog';
import type { ServiceBreakerOptions } from './serviceBreaker';
import type { CatalogService } from './types';

// Dependency-injection service for the data layer.
// Pass `breaker` to simulate a slow/flaky service, e.g.
// <ServicesProvider breaker={{ enabled: true }}> — off by default.

const instrumentedCatalog = withInstrumentation(httpCatalog);

interface Services {
  catalog: CatalogService;
}

const ServicesContext = createContext<Services>({
  catalog: instrumentedCatalog,
});

export function ServicesProvider({
  catalog: catalogOverride,
  breaker,
  children,
}: {
  catalog?: CatalogService;
  breaker?: ServiceBreakerOptions;
  children: React.ReactNode;
}) {
  const liveCatalog = useHttpCatalog(breaker);

  const value = useMemo(
    () => ({
      catalog: catalogOverride ?? withInstrumentation(liveCatalog),
    }),
    [catalogOverride, liveCatalog],
  );
  return <ServicesContext.Provider value={value}>{children}</ServicesContext.Provider>;
}

export function useCatalog(): CatalogService {
  return useContext(ServicesContext).catalog;
}
