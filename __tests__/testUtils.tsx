import React from 'react';

import { createCatalogService, type CatalogService } from '../src/api/catalog';
import { ServicesProvider } from '../src/api/ServicesContext';
import type { TrailerService } from '../src/api/trailers';
import { MyListProvider } from '../src/store/MyListContext';

/** Zero-latency, never-failing catalog for deterministic UI tests. */
export const instantCatalog = () =>
  createCatalogService({ minDelayMs: 0, maxDelayMs: 0, failureRate: 0 });

/** Offline trailer service: always resolves the bundled fallback clip. */
export const fallbackTrailers = (): TrailerService => ({
  resolvePreview: async (movie) => ({ source: 'fallback', videoUrl: movie.previewUrl }),
});

export function Providers({
  catalog = instantCatalog(),
  trailers = fallbackTrailers(),
  children,
}: {
  catalog?: CatalogService;
  trailers?: TrailerService;
  children: React.ReactNode;
}) {
  return (
    <ServicesProvider catalog={catalog} trailers={trailers}>
      <MyListProvider>{children}</MyListProvider>
    </ServicesProvider>
  );
}

export const fakeNavigation = () =>
  ({
    navigate: jest.fn(),
    goBack: jest.fn(),
  }) as any;
