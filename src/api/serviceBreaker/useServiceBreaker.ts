import { useMemo } from 'react';

import { createServiceBreaker } from './createServiceBreaker';
import type { ServiceBreaker } from './ServiceBreaker';
import type { ServiceBreakerOptions } from './ServiceBreakerOptions';

/**
 * React-facing wrapper around `createServiceBreaker`. Options are destructured
 * so an inline object literal (`useServiceBreaker({ enabled: true })`) still
 * yields a stable breaker across renders — the memo keys off the individual
 * values, not the object identity.
 */
export function useServiceBreaker({
  enabled,
  minDelayMs,
  maxDelayMs,
  failureRate,
  createError,
  random,
}: ServiceBreakerOptions = {}): ServiceBreaker {
  return useMemo(
    () =>
      createServiceBreaker({
        enabled,
        minDelayMs,
        maxDelayMs,
        failureRate,
        createError,
        random,
      }),
    [enabled, minDelayMs, maxDelayMs, failureRate, createError, random],
  );
}
