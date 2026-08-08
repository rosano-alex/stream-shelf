import { CatalogError, NotFoundError, type CatalogService } from '../src/api/types';
import { RAILS } from './fixtures';

/**
 * Test-only simulated catalog: behaves like a real network client (every
 * call resolves after a randomized delay and occasionally rejects with the
 * same errors the real httpCatalog throws), so screen tests exercise
 * loading, error, and retry without hitting the network. The app itself
 * always talks to the real HTTP-backed catalog — see ../src/api/httpCatalog.
 */

export { CatalogError, NotFoundError, type CatalogService };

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
