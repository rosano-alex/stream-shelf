import { createSequenceDetector } from '../src/debug/sequenceDetector';

const feed = (detector: ReturnType<typeof createSequenceDetector>, events: string[]) =>
  events.map((event) => detector.handle(event));

describe('remote sequence detector', () => {
  it('fires on stop, stop, play, play', () => {
    const detector = createSequenceDetector();

    expect(feed(detector, ['stop', 'stop', 'play', 'play'])).toEqual([
      false,
      false,
      false,
      true,
    ]);
  });

  it('ignores unrelated events and incomplete sequences', () => {
    const detector = createSequenceDetector();

    expect(
      feed(detector, ['up', 'select', 'stop', 'play', 'stop', 'play']),
    ).toEqual([false, false, false, false, false, false]);
  });

  it('recovers from an extra leading stop (overlapping input)', () => {
    const detector = createSequenceDetector();

    expect(feed(detector, ['stop', 'stop', 'stop', 'play', 'play'])).toEqual([
      false,
      false,
      false,
      false,
      true,
    ]);
  });

  it('resets when presses are too far apart', () => {
    let time = 0;
    const detector = createSequenceDetector(undefined, {
      stepTimeoutMs: 3000,
      now: () => time,
    });

    detector.handle('stop');
    time += 1000;
    detector.handle('stop');
    time += 5000; // too slow — combination restarts
    detector.handle('play');
    time += 1000;
    expect(detector.handle('play')).toBe(false);

    // Entered promptly, it still works afterwards.
    expect(feed(detector, ['stop', 'stop', 'play', 'play'])).toEqual([
      false,
      false,
      false,
      true,
    ]);
  });

  it('supports the tvOS play/pause fallback sequence', () => {
    const detector = createSequenceDetector();

    expect(
      feed(detector, ['playPause', 'playPause', 'playPause', 'playPause']),
    ).toEqual([false, false, false, true]);
  });

  it('can fire again after a completed sequence', () => {
    const detector = createSequenceDetector();

    feed(detector, ['stop', 'stop', 'play', 'play']);
    expect(feed(detector, ['stop', 'stop', 'play', 'play'])).toEqual([
      false,
      false,
      false,
      true,
    ]);
  });
});
