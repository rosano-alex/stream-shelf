export interface ServiceBreaker {
  /**
   * Awaits the simulated latency, then either resolves or throws to simulate
   * a flaky service. Resolves immediately when the breaker is disabled.
   */
  trip(): Promise<void>;
  /** Convenience: `trip()` first, then run the real operation. */
  run<T>(operation: () => Promise<T>): Promise<T>;
}
