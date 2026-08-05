import React, { createContext, useContext } from 'react';

import { catalog, type CatalogService } from './catalog';

/**
 * Dependency-injection seam for the data layer: the app uses the real
 * simulated catalog, tests inject a deterministic one.
 */
const ServicesContext = createContext<CatalogService>(catalog);

export function ServicesProvider({
  catalog: catalogOverride,
  children,
}: {
  catalog?: CatalogService;
  children: React.ReactNode;
}) {
  return (
    <ServicesContext.Provider value={catalogOverride ?? catalog}>
      {children}
    </ServicesContext.Provider>
  );
}

export function useCatalog(): CatalogService {
  return useContext(ServicesContext);
}
