import type { StoreApi } from 'zustand/vanilla';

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

export type PerfListener = (snapshot: PerfSnapshot) => void;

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
  subscribe(listener: PerfListener): () => void;
}
