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
