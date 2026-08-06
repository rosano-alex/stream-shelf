import type { ServiceBreaker } from './serviceBreaker';

export interface HttpCatalogServiceOptions {
  baseUrl?: string;
  /** Injectable for tests. */
  fetchFn?: typeof fetch;
  /**
   * Optional fault injector applied around every request — simulates latency
   * and occasional failure. Omit for straight-through, real behavior.
   */
  breaker?: ServiceBreaker;
}
