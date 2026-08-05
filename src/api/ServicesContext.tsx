import React, { createContext, useContext } from 'react';

import { withInstrumentation } from '../logging/instrumentedCatalog';
import { catalog, type CatalogService } from './catalog';

/**
 * Dependency-injection seam for the data layer: the app uses the real
 * simulated catalog (instrumented so the debug panel sees every request),
 * tests inject a deterministic one.
 */
const instrumentedCatalog = withInstrumentation(catalog);

const ServicesContext = createContext<CatalogService>(instrumentedCatalog);

export function ServicesProvider({
  catalog: catalogOverride,
  children,
}: {
  catalog?: CatalogService;
  children: React.ReactNode;
}) {
  return (
    <ServicesContext.Provider value={catalogOverride ?? instrumentedCatalog}>
      {children}
    </ServicesContext.Provider>
  );
}

export function useCatalog(): CatalogService {
  return useContext(ServicesContext);
}
