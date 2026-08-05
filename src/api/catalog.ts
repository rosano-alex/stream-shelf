import { RAILS } from './fixtures';
import type { Movie, Rail } from './types';

/**
 * Simulated remote catalog. Behaves like a real network client: every call
 * resolves after a randomized delay and occasionally rejects, so the UI has
 * to handle loading, error, and retry for real.
 */

export class CatalogError extends Error {
  readonly retryable = true;

  constructor(message = 'The catalog service is unavailable. Please try again.') {
    super(message);
    this.name = 'CatalogError';
  }
}

export class NotFoundError extends Error {
  readonly retryable = false;

  constructor(id: string) {
    super(`Movie "${id}" was not found in the catalog.`);
    this.name = 'NotFoundError';
  }
}

export interface CatalogServiceOptions {
  /** Lower bound of the simulated latency window. */
  minDelayMs?: number;
  /** Upper bound of the simulated latency window. */
  maxDelayMs?: number;
  /** Probability in [0, 1] that a request fails with CatalogError. */
  failureRate?: number;
  /** Randomness source, injectable for deterministic tests. */
  random?: () => number;
}

export interface CatalogService {
  fetchRails(): Promise<Rail[]>;
  fetchMovie(id: string): Promise<Movie>;
}

export function createCatalogService({
  minDelayMs = 450,
  maxDelayMs = 1200,
  failureRate = 0.15,
  random = Math.random,
}: CatalogServiceOptions = {}): CatalogService {
  const simulateRequest = async (): Promise<void> => {
    const delay = minDelayMs + random() * Math.max(0, maxDelayMs - minDelayMs);
    await new Promise((resolve) => setTimeout(resolve, delay));
    if (random() < failureRate) {
      throw new CatalogError();
    }
  };

  return {
    async fetchRails() {
      await simulateRequest();
      // Deep-ish copy so consumers can never mutate the fixture "database".
      return RAILS.map((rail) => ({ ...rail, movies: [...rail.movies] }));
    },

    async fetchMovie(id: string) {
      await simulateRequest();
      const movie = RAILS.flatMap((rail) => rail.movies).find((m) => m.id === id);
      if (!movie) {
        throw new NotFoundError(id);
      }
      return { ...movie };
    },
  };
}

/** Default instance used by the app at runtime. */
export const catalog = createCatalogService();
