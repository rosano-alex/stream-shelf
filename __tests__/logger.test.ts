import { createLogger, formatLogTime } from '../src/logging/logger';

const makeLogger = (overrides = {}) =>
  createLogger({ mirrorToConsole: false, ...overrides });

describe('logging framework', () => {
  it('records leveled, tagged entries with timestamps and increasing ids', () => {
    let time = 1000;
    const log = makeLogger({ now: () => time });

    log.info('app', 'started');
    time = 2500;
    log.error('network', 'request failed', { status: 503 });

    const [first, second] = log.getEntries();
    expect(first).toMatchObject({ level: 'info', tag: 'app', message: 'started', timestamp: 1000 });
    expect(second).toMatchObject({
      level: 'error',
      tag: 'network',
      message: 'request failed',
      timestamp: 2500,
      data: { status: 503 },
    });
    expect(second.id).toBeGreaterThan(first.id);
  });

  it('drops the oldest entries once the ring buffer is full', () => {
    const log = makeLogger({ maxEntries: 3 });

    for (let i = 1; i <= 5; i++) {
      log.debug('test', `entry ${i}`);
    }

    expect(log.getEntries().map((entry) => entry.message)).toEqual([
      'entry 3',
      'entry 4',
      'entry 5',
    ]);
  });

  it('notifies subscribers of new entries until they unsubscribe', () => {
    const log = makeLogger();
    const seen: string[] = [];
    const unsubscribe = log.subscribe((entry) => seen.push(entry.message));

    log.info('app', 'one');
    unsubscribe();
    log.info('app', 'two');

    expect(seen).toEqual(['one']);
  });

  it('returns a snapshot that cannot mutate the buffer', () => {
    const log = makeLogger();
    log.info('app', 'kept');

    log.getEntries().pop();

    expect(log.getEntries()).toHaveLength(1);
  });

  it('formats timestamps as HH:MM:SS.mmm', () => {
    const noon = new Date(2026, 0, 1, 12, 3, 4, 56).getTime();
    expect(formatLogTime(noon)).toBe('12:03:04.056');
  });
});
