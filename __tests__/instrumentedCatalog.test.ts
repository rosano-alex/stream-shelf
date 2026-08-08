import { createCatalogService } from './catalog';
import { withInstrumentation } from '../src/logging/instrumentedCatalog';
import { createLogger } from '../src/logging/logger';
import { createPerfMonitor } from '../src/logging/performance';

const quiet = () => createLogger({ mirrorToConsole: false });

describe('instrumented catalog', () => {
  it('logs request start and success with duration', async () => {
    const log = quiet();
    const service = withInstrumentation(
      createCatalogService({ minDelayMs: 0, maxDelayMs: 0, failureRate: 0 }),
      { log },
    );

    await service.fetchRails();

    const messages = log.getEntries().map((entry) => `${entry.level}:${entry.message}`);
    expect(messages[0]).toBe('debug:fetchRails → request started');
    expect(messages[1]).toMatch(/^info:fetchRails succeeded in \d+ms$/);
  });

  it('logs failures under the network tag and rethrows', async () => {
    const log = quiet();
    const service = withInstrumentation(
      createCatalogService({ minDelayMs: 0, maxDelayMs: 0, failureRate: 1 }),
      { log },
    );

    await expect(service.fetchMovie('skyfall')).rejects.toThrow();

    const failure = log.getEntries().find((entry) => entry.level === 'error');
    expect(failure).toBeDefined();
    expect(failure!.tag).toBe('network');
    expect(failure!.message).toMatch(/fetchMovie\(skyfall\) failed after \d+ms/);
  });

  it('feeds request durations and outcomes into the performance monitor', async () => {
    const perf = createPerfMonitor();
    const ok = withInstrumentation(
      createCatalogService({ minDelayMs: 0, maxDelayMs: 0, failureRate: 0 }),
      { log: quiet(), perf },
    );
    const failing = withInstrumentation(
      createCatalogService({ minDelayMs: 0, maxDelayMs: 0, failureRate: 1 }),
      { log: quiet(), perf },
    );

    await ok.fetchRails();
    await expect(failing.fetchRails()).rejects.toThrow();

    const { requests } = perf.getSnapshot();
    expect(requests.total).toBe(2);
    expect(requests.succeeded).toBe(1);
    expect(requests.failed).toBe(1);
    expect(requests.lastDurationMs).not.toBeNull();
  });
});
