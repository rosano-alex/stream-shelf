import { DEBUG_PANEL_SEQUENCES } from './sequences';
import type { SequenceDetector } from './SequenceDetector';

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
