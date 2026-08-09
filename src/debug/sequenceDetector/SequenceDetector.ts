/**
 * Matches a secret sequence of remote-control key events. Keeps a rolling
 * buffer of recent events and fires when its tail equals any configured
 * sequence, so overlapping input ("stop stop stop play play") still works.
 */
export interface SequenceDetector {
  /** Feed one event type; returns true when a sequence just completed. */
  handle(eventType: string): boolean;
  reset(): void;
}
