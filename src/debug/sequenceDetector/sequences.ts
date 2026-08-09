/** The debug panel unlock: press stop, stop, play, play. */
export const DEBUG_PANEL_SEQUENCES: string[][] = [
  ['stop', 'stop', 'play', 'play'],
  // The Siri remote has a single play/pause button and no stop button, so
  // tvOS gets an equivalent four-press unlock.
  ['playPause', 'playPause', 'playPause', 'playPause'],
];
