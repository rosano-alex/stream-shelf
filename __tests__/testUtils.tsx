import React from 'react';

import { createCatalogService, type CatalogService } from '../src/api/catalog';
import { ServicesProvider } from '../src/api/ServicesContext';
import { MyListProvider } from '../src/store/MyListContext';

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
  return (
    <ServicesProvider catalog={catalog}>
      <MyListProvider>{children}</MyListProvider>
    </ServicesProvider>
  );
}

export const fakeNavigation = () =>
  ({
    navigate: jest.fn(),
    goBack: jest.fn(),
  }) as any;
