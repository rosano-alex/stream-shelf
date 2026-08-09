import React, { createContext, useContext, useMemo } from 'react';

import { withInstrumentation } from '../logging/instrumentedCatalog';
import { httpCatalog } from './httpCatalog';
import type { CatalogService } from './types';

/**
 * Dependency-injection seam for the data layer: the app always uses the real
 * HTTP-backed catalog (stream-shelf-server, instrumented so the debug panel
 * sees every request); tests inject a deterministic one (see
 * __tests__/catalog.ts).
 */
const instrumentedCatalog = withInstrumentation(httpCatalog);

interface Services {
  catalog: CatalogService;
}

const ServicesContext = createContext<Services>({
  catalog: instrumentedCatalog,
});

export function ServicesProvider({
  catalog: catalogOverride,
  children,
}: {
  catalog?: CatalogService;
  children: React.ReactNode;
}) {
  const value = useMemo(
    () => ({
      catalog: catalogOverride ?? instrumentedCatalog,
    }),
    [catalogOverride],
  );
  return <ServicesContext.Provider value={value}>{children}</ServicesContext.Provider>;
}

export function useCatalog(): CatalogService {
  return useContext(ServicesContext).catalog;
}
