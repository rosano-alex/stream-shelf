import { QueryClientProvider } from '@tanstack/react-query';
import React, { useState } from 'react';

import { createQueryClient } from '../src/api/queryClient';
import { ServicesProvider } from '../src/api/ServicesContext';
import type { CatalogService } from '../src/api/types';
import { useMyListStore } from '../src/store/myListStore';
import { createCatalogService } from './catalog';

/** Zero-latency, never-failing catalog for deterministic UI tests. */
export const instantCatalog = () =>
  createCatalogService({ minDelayMs: 0, maxDelayMs: 0, failureRate: 0 });

export function Providers({
  catalog = instantCatalog(),
  children,
}: {
  catalog?: CatalogService;
  children: React.ReactNode;
}) {
  // Fresh client per render so cached query data never leaks between tests.
  const [queryClient] = useState(() => createQueryClient());
  return (
    <QueryClientProvider client={queryClient}>
      <ServicesProvider catalog={catalog}>{children}</ServicesProvider>
    </QueryClientProvider>
  );
}

export const fakeNavigation = () =>
  ({
    navigate: jest.fn(),
    goBack: jest.fn(),
  }) as any;

/**
 * Resets the (module-singleton) My List store to an empty, already-hydrated
 * state for test isolation. Tests specifically about hydration/persistence
 * timing live in myListStore.test.ts and drive `persist.rehydrate()` directly.
 */
export function resetMyListStore() {
  useMyListStore.setState({ items: [], isHydrated: true });
}
