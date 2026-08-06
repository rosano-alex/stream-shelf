import { CatalogError } from '../types';
import type { ServiceBreaker } from './ServiceBreaker';
import type { ServiceBreakerOptions } from './ServiceBreakerOptions';

/**
 * Local fault injector: makes a real service behave like a slow, flaky one
 * so the UI's loading, error, and retry paths can be exercised on demand.
 * Every knob is injectable, so tests can drive it deterministically.
 *
 * Plain factory (not a hook) so it works outside React too — see
 * `useServiceBreaker` for the React-facing wrapper.
 */
export function createServiceBreaker({
  enabled = false,
  minDelayMs = 450,
  maxDelayMs = 1200,
  failureRate = 0.15,
  createError = () => new CatalogError(),
  random = Math.random,
}: ServiceBreakerOptions = {}): ServiceBreaker {
  const trip = async (): Promise<void> => {
    if (!enabled) return;

    const spread = Math.max(0, maxDelayMs - minDelayMs);
    const delayMs = minDelayMs + random() * spread;
    if (delayMs > 0) {
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }

    if (random() < failureRate) {
      throw createError();
    }
  };

  return {
    trip,
    async run(operation) {
      await trip();
      return operation();
    },
  };
}
