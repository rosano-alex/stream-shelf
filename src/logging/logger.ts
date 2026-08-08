import { createStore, type StoreApi } from 'zustand/vanilla';

export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

export interface LogEntry {
  id: number;
  /** Epoch millis when the entry was recorded. */
  timestamp: number;
  level: LogLevel;
  /** Subsystem tag: 'app', 'catalog', 'network', 'my-list', 'navigation', 'debug'… */
  tag: string;
  message: string;
  data?: unknown;
}

interface LogState {
  entries: LogEntry[];
}

type Listener = (entry: LogEntry) => void;

interface LoggerOptions {
  /** Ring-buffer capacity; oldest entries are dropped past this. */
  maxEntries?: number;
  /** Also forward entries to the console (dev builds). */
  mirrorToConsole?: boolean;
  /** Injectable clock for deterministic tests. */
  now?: () => number;
}

export interface Logger {
  configure(options: Pick<LoggerOptions, 'mirrorToConsole'>): void;
  log(level: LogLevel, tag: string, message: string, data?: unknown): LogEntry;
  debug(tag: string, message: string, data?: unknown): LogEntry;
  info(tag: string, message: string, data?: unknown): LogEntry;
  warn(tag: string, message: string, data?: unknown): LogEntry;
  error(tag: string, message: string, data?: unknown): LogEntry;
  /** Oldest → newest snapshot copy of the buffer. */
  getEntries(): LogEntry[];
  /** The underlying Zustand vanilla store, for reactive bindings via `useStore`. */
  getStore(): StoreApi<LogState>;
  /** Notifies on every new entry; returns an unsubscribe function. */
  subscribe(listener: Listener): () => void;
  clear(): void;
}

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
  const listeners = new Set<Listener>();
  let nextId = 1;
  let mirrorToConsole = initialMirrorToConsole;

  const log: Logger['log'] = (level, tag, message, data) => {
    const entry: LogEntry = {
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

/** HH:MM:SS.mmm for on-screen timestamps. */
export function formatLogTime(timestamp: number): string {
  const d = new Date(timestamp);
  const pad = (n: number, width = 2) => String(n).padStart(width, '0');
  return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}.${pad(d.getMilliseconds(), 3)}`;
}

/** App-wide logger instance. */
export const logger = createLogger();
