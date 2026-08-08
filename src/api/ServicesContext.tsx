import React, { createContext, useContext, useMemo } from 'react';

import { withInstrumentation } from '../logging/instrumentedCatalog';
import { httpCatalog } from './httpCatalog';
import { trailers, type TrailerService } from './trailers';
import type { CatalogService } from './types';

/**
 * Dependency-injection seam for the data layer: the app uses the real
 * HTTP-backed catalog (stream-shelf-server, instrumented so the debug panel
 * sees every request) and the TMDB-backed trailer resolver; tests inject
 * deterministic ones. The old in-process simulated catalog (./catalog.ts)
 * is kept around for its own test suite but is no longer the runtime default.
 */
const instrumentedCatalog = withInstrumentation(httpCatalog);

interface Services {
  catalog: CatalogService;
  trailers: TrailerService;
}

const ServicesContext = createContext<Services>({
  catalog: instrumentedCatalog,
  trailers,
});

export function ServicesProvider({
  catalog: catalogOverride,
  trailers: trailersOverride,
  children,
}: {
  catalog?: CatalogService;
  trailers?: TrailerService;
  children: React.ReactNode;
}) {
  const value = useMemo(
    () => ({
      catalog: catalogOverride ?? instrumentedCatalog,
      trailers: trailersOverride ?? trailers,
    }),
    [catalogOverride, trailersOverride],
  );
  return <ServicesContext.Provider value={value}>{children}</ServicesContext.Provider>;
}

export function useCatalog(): CatalogService {
  return useContext(ServicesContext).catalog;
}

export function useTrailers(): TrailerService {
  return useContext(ServicesContext).trailers;
}
