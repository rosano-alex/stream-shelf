/**
 * Matches a secret sequence of remote-control key events. Keeps a rolling
 * buffer of recent events and fires when its tail equals any configured
 * sequence, so overlapping input ("stop stop stop play play") still works.
 */

/** The debug panel unlock: press stop, stop, play, play. */
export const DEBUG_PANEL_SEQUENCES: string[][] = [
  ['stop', 'stop', 'play', 'play'],
  // The Siri remote has a single play/pause button and no stop button, so
  // tvOS gets an equivalent four-press unlock.
  ['playPause', 'playPause', 'playPause', 'playPause'],
];

export interface SequenceDetector {
  /** Feed one event type; returns true when a sequence just completed. */
  handle(eventType: string): boolean;
  reset(): void;
}

export function createSequenceDetector(
  sequences: string[][] = DEBUG_PANEL_SEQUENCES,
  {
    stepTimeoutMs = 3000,
    now = Date.now,
  }: { stepTimeoutMs?: number; now?: () => number } = {},
): SequenceDetector {
  const maxLength = Math.max(...sequences.map((sequence) => sequence.length));
  let buffer: string[] = [];
  let lastEventAt = 0;

  return {
    handle(eventType: string): boolean {
      const timestamp = now();
      if (timestamp - lastEventAt > stepTimeoutMs) {
        // Too slow between presses — start the combination over.
        buffer = [];
      }
      lastEventAt = timestamp;

      buffer.push(eventType);
      if (buffer.length > maxLength) {
        buffer.splice(0, buffer.length - maxLength);
      }

      for (const sequence of sequences) {
        if (buffer.length < sequence.length) continue;
        const tail = buffer.slice(buffer.length - sequence.length);
        if (sequence.every((step, index) => step === tail[index])) {
          buffer = [];
          return true;
        }
      }
      return false;
    },

    reset() {
      buffer = [];
      lastEventAt = 0;
    },
  };
}
