export interface ServiceBreakerOptions {
  /**
   * Master switch. Defaults to false so real builds are never artificially
   * slowed or failed — turn it on explicitly to demo loading/error/retry.
   */
  enabled?: boolean;
  /** Lower bound of the simulated latency window, in ms. */
  minDelayMs?: number;
  /** Upper bound of the simulated latency window, in ms. */
  maxDelayMs?: number;
  /** Probability in [0, 1] that a call trips and throws instead of running. */
  failureRate?: number;
  /** Error thrown when the breaker trips. Defaults to a retryable CatalogError. */
  createError?: () => Error;
  /** Randomness source, injectable for deterministic tests. */
  random?: () => number;
}
