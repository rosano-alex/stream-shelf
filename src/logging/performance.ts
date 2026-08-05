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

/**
 * Lightweight app performance monitor: JS frame rate sampled once per
 * second via requestAnimationFrame, uptime, and catalog request stats fed
 * by the instrumented API client.
 */
export class PerfMonitor {
  private startedAt: number | null = null;
  private frameCount = 0;
  private fpsSamples: number[] = [];
  private rafId: number | null = null;
  private intervalId: ReturnType<typeof setInterval> | null = null;
  private listeners = new Set<Listener>();
  private now: () => number;

  private requestCount = 0;
  private requestFailures = 0;
  private requestTotalMs = 0;
  private requestLastMs: number | null = null;

  constructor({ now = Date.now }: { now?: () => number } = {}) {
    this.now = now;
  }

  /** Idempotent; begins the frame-rate sampling loop. */
  start() {
    if (this.startedAt !== null) return;
    this.startedAt = this.now();

    const onFrame = () => {
      this.frameCount += 1;
      this.rafId = requestAnimationFrame(onFrame);
    };
    this.rafId = requestAnimationFrame(onFrame);

    this.intervalId = setInterval(() => {
      this.fpsSamples.push(this.frameCount);
      this.frameCount = 0;
      if (this.fpsSamples.length > MAX_FPS_SAMPLES) {
        this.fpsSamples.splice(0, this.fpsSamples.length - MAX_FPS_SAMPLES);
      }
      this.emit();
    }, 1000);
  }

  stop() {
    if (this.rafId !== null) cancelAnimationFrame(this.rafId);
    if (this.intervalId !== null) clearInterval(this.intervalId);
    this.rafId = null;
    this.intervalId = null;
    this.startedAt = null;
    this.frameCount = 0;
    this.fpsSamples = [];
  }

  recordRequest(durationMs: number, ok: boolean) {
    this.requestCount += 1;
    if (!ok) this.requestFailures += 1;
    this.requestTotalMs += durationMs;
    this.requestLastMs = durationMs;
    this.emit();
  }

  getSnapshot(): PerfSnapshot {
    const samples = this.fpsSamples;
    return {
      uptimeMs: this.startedAt === null ? 0 : this.now() - this.startedAt,
      fps: {
        current: samples.length > 0 ? samples[samples.length - 1] : null,
        average:
          samples.length > 0
            ? Math.round(samples.reduce((sum, n) => sum + n, 0) / samples.length)
            : null,
        min: samples.length > 0 ? Math.min(...samples) : null,
      },
      requests: {
        total: this.requestCount,
        succeeded: this.requestCount - this.requestFailures,
        failed: this.requestFailures,
        failureRate: this.requestCount === 0 ? 0 : this.requestFailures / this.requestCount,
        averageDurationMs:
          this.requestCount === 0 ? null : Math.round(this.requestTotalMs / this.requestCount),
        lastDurationMs: this.requestLastMs,
      },
    };
  }

  /** Notified roughly once per second (and on request activity). */
  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private emit() {
    if (this.listeners.size === 0) return;
    const snapshot = this.getSnapshot();
    for (const listener of this.listeners) {
      listener(snapshot);
    }
  }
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
export const perfMonitor = new PerfMonitor();
