import { createStore } from 'zustand/vanilla';

import type { PerfMonitor, PerfSnapshot } from './types';

const MAX_FPS_SAMPLES = 60;

/**
 * Lightweight app performance monitor: JS frame rate sampled once per
 * second via requestAnimationFrame, uptime, and catalog request stats fed
 * by the instrumented API client. State lives in a Zustand vanilla store
 * so components can bind to it reactively via `useStore(perf.getStore())`.
 */
export function createPerfMonitor({ now = Date.now }: { now?: () => number } = {}): PerfMonitor {
  let startedAt: number | null = null;
  let frameCount = 0;
  let fpsSamples: number[] = [];
  let rafId: number | null = null;
  let intervalId: ReturnType<typeof setInterval> | null = null;

  let requestCount = 0;
  let requestFailures = 0;
  let requestTotalMs = 0;
  let requestLastMs: number | null = null;

  const computeSnapshot = (): PerfSnapshot => ({
    uptimeMs: startedAt === null ? 0 : now() - startedAt,
    fps: {
      current: fpsSamples.length > 0 ? fpsSamples[fpsSamples.length - 1] : null,
      average:
        fpsSamples.length > 0
          ? Math.round(fpsSamples.reduce((sum, n) => sum + n, 0) / fpsSamples.length)
          : null,
      min: fpsSamples.length > 0 ? Math.min(...fpsSamples) : null,
    },
    requests: {
      total: requestCount,
      succeeded: requestCount - requestFailures,
      failed: requestFailures,
      failureRate: requestCount === 0 ? 0 : requestFailures / requestCount,
      averageDurationMs: requestCount === 0 ? null : Math.round(requestTotalMs / requestCount),
      lastDurationMs: requestLastMs,
    },
  });

  const store = createStore<PerfSnapshot>(() => computeSnapshot());
  const emit = () => store.setState(computeSnapshot());

  return {
    start() {
      if (startedAt !== null) return;
      startedAt = now();

      const onFrame = () => {
        frameCount += 1;
        rafId = requestAnimationFrame(onFrame);
      };
      rafId = requestAnimationFrame(onFrame);

      intervalId = setInterval(() => {
        fpsSamples = [...fpsSamples, frameCount].slice(-MAX_FPS_SAMPLES);
        frameCount = 0;
        emit();
      }, 1000);
    },

    stop() {
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (intervalId !== null) clearInterval(intervalId);
      rafId = null;
      intervalId = null;
      startedAt = null;
      frameCount = 0;
      fpsSamples = [];
    },

    recordRequest(durationMs, ok) {
      requestCount += 1;
      if (!ok) requestFailures += 1;
      requestTotalMs += durationMs;
      requestLastMs = durationMs;
      emit();
    },

    getSnapshot: () => computeSnapshot(),
    getStore: () => store,
    subscribe: (listener) => store.subscribe((state) => listener(state)),
  };
}
