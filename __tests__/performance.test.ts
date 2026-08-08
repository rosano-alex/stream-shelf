import { createPerfMonitor, formatUptime } from '../src/logging/performance';

describe('performance monitor', () => {
  afterEach(() => {
    jest.useRealTimers();
  });

  it('tracks request counts, failure rate, and latencies', () => {
    const perf = createPerfMonitor();

    perf.recordRequest(100, true);
    perf.recordRequest(300, true);
    perf.recordRequest(200, false);

    const { requests } = perf.getSnapshot();
    expect(requests).toEqual({
      total: 3,
      succeeded: 2,
      failed: 1,
      failureRate: 1 / 3,
      averageDurationMs: 200,
      lastDurationMs: 200,
    });
  });

  it('reports uptime once started', () => {
    let time = 10_000;
    const perf = createPerfMonitor({ now: () => time });

    expect(perf.getSnapshot().uptimeMs).toBe(0);
    perf.start();
    time = 75_000;
    expect(perf.getSnapshot().uptimeMs).toBe(65_000);
    perf.stop();
  });

  it('samples frames into per-second FPS buckets', () => {
    jest.useFakeTimers();
    const perf = createPerfMonitor();
    perf.start();

    // Fake-timer environments drive requestAnimationFrame from the timer
    // queue; advancing one second collects at least one sample bucket.
    jest.advanceTimersByTime(2000);

    const { fps } = perf.getSnapshot();
    expect(fps.current).not.toBeNull();
    expect(fps.average).not.toBeNull();
    perf.stop();
  });

  it('notifies subscribers on request activity', () => {
    const perf = createPerfMonitor();
    const seen: number[] = [];
    const unsubscribe = perf.subscribe((snapshot) => seen.push(snapshot.requests.total));

    perf.recordRequest(50, true);
    unsubscribe();
    perf.recordRequest(60, true);

    expect(seen).toEqual([1]);
  });

  it('formats uptime for humans', () => {
    expect(formatUptime(0)).toBe('0:00');
    expect(formatUptime(65_000)).toBe('1:05');
    expect(formatUptime(3_725_000)).toBe('1:02:05');
  });
});
