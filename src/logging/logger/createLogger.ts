import { createStore } from 'zustand/vanilla';

import { formatLogTime } from './formatLogTime';
import type { Logger, LoggerOptions, LogListener, LogState } from './types';

/**
 * Tiny structured logging framework: leveled, tagged, timestamped entries
 * held in a Zustand vanilla store (a ring buffer under the hood), so any
 * component can bind to it reactively via `useStore(logger.getStore())`.
 * The in-app debug panel renders the buffer live; dev builds also mirror
 * to the console.
 */
export function createLogger({
  maxEntries = 500,
  mirrorToConsole: initialMirrorToConsole = typeof __DEV__ !== 'undefined' && __DEV__,
  now = Date.now,
}: LoggerOptions = {}): Logger {
  const store = createStore<LogState>(() => ({ entries: [] }));
  const listeners = new Set<LogListener>();
  let nextId = 1;
  let mirrorToConsole = initialMirrorToConsole;

  const log: Logger['log'] = (level, tag, message, data) => {
    const entry = {
      id: nextId++,
      timestamp: now(),
      level,
      tag,
      message,
      ...(data !== undefined ? { data } : {}),
    };
    store.setState((state) => {
      const entries = [...state.entries, entry];
      return { entries: entries.slice(Math.max(0, entries.length - maxEntries)) };
    });
    if (mirrorToConsole) {
      const line = `[${formatLogTime(entry.timestamp)}] [${tag}] ${message}`;
      // eslint-disable-next-line no-console
      console[level === 'debug' ? 'log' : level](line, ...(data !== undefined ? [data] : []));
    }
    listeners.forEach((listener) => listener(entry));
    return entry;
  };

  return {
    configure(options) {
      if (options.mirrorToConsole !== undefined) {
        mirrorToConsole = options.mirrorToConsole;
      }
    },
    log,
    debug: (tag, message, data) => log('debug', tag, message, data),
    info: (tag, message, data) => log('info', tag, message, data),
    warn: (tag, message, data) => log('warn', tag, message, data),
    error: (tag, message, data) => log('error', tag, message, data),
    getEntries: () => [...store.getState().entries],
    getStore: () => store,
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    clear: () => store.setState({ entries: [] }),
  };
}
