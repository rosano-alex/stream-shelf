import { createCatalogService } from '../src/api/catalog';
import { withInstrumentation } from '../src/logging/instrumentedCatalog';
import { Logger } from '../src/logging/logger';

const quiet = () => new Logger({ mirrorToConsole: false });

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
});
