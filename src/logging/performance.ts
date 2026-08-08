import { createStore, type StoreApi } from 'zustand/vanilla';

export interface RequestStats {
  total: number;
  succeeded: number;
  failed: number;
  /** Failure rate in [0, 1]; 0 when no requests yet. */
  failureRate: number;
  averageDurationMs: number | null;
  lastDurationMs: number | null;
}

export interface PerfSnapshot {
  uptimeMs: number;
  fps: {
    current: number | null;
    average: number | null;
    min: number | null;
  };
  requests: RequestStats;
}

type Listener = (snapshot: PerfSnapshot) => void;

const MAX_FPS_SAMPLES = 60;

export interface PerfMonitor {
  /** Idempotent; begins the frame-rate sampling loop. */
  start(): void;
  stop(): void;
  recordRequest(durationMs: number, ok: boolean): void;
  /** Always computed live from current counters — never stale between ticks. */
  getSnapshot(): PerfSnapshot;
  /**
   * The underlying Zustand vanilla store, for reactive bindings via
   * `useStore`. Unlike `getSnapshot()`, its cached value only refreshes on
   * `recordRequest()` and the once-per-second sampling tick — fine for a UI
   * that redraws on those events, not a substitute for the live pull above.
   */
  getStore(): StoreApi<PerfSnapshot>;
  /** Notified roughly once per second (and on request activity). */
  subscribe(listener: Listener): () => void;
}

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

/** mm:ss (or h:mm:ss) for the metrics tab. */
export function formatUptime(uptimeMs: number): string {
  const totalSeconds = Math.floor(uptimeMs / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return hours > 0
    ? `${hours}:${pad(minutes)}:${pad(seconds)}`
    : `${minutes}:${pad(seconds)}`;
}

/** App-wide monitor instance. */
export const perfMonitor = createPerfMonitor();
