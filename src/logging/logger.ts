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

/**
 * Tiny structured logging framework: leveled, tagged, timestamped entries
 * held in a Zustand vanilla store (a ring buffer under the hood), so any
 * component can bind to it reactively via `useStore(logger.getStore())`.
 * The in-app debug panel renders the buffer live; dev builds also mirror
 * to the console.
 */
export class Logger {
  private store: StoreApi<LogState>;
  private listeners = new Set<Listener>();
  private nextId = 1;
  private maxEntries: number;
  private mirrorToConsole: boolean;
  private now: () => number;

  constructor({
    maxEntries = 500,
    mirrorToConsole = typeof __DEV__ !== 'undefined' && __DEV__,
    now = Date.now,
  }: LoggerOptions = {}) {
    this.maxEntries = maxEntries;
    this.mirrorToConsole = mirrorToConsole;
    this.now = now;
    this.store = createStore<LogState>(() => ({ entries: [] }));
  }

  configure(options: Pick<LoggerOptions, 'mirrorToConsole'>) {
    if (options.mirrorToConsole !== undefined) {
      this.mirrorToConsole = options.mirrorToConsole;
    }
  }

  log(level: LogLevel, tag: string, message: string, data?: unknown): LogEntry {
    const entry: LogEntry = {
      id: this.nextId++,
      timestamp: this.now(),
      level,
      tag,
      message,
      ...(data !== undefined ? { data } : {}),
    };
    this.store.setState((state) => {
      const entries = [...state.entries, entry];
      if (entries.length > this.maxEntries) {
        entries.splice(0, entries.length - this.maxEntries);
      }
      return { entries };
    });
    if (this.mirrorToConsole) {
      const line = `[${formatLogTime(entry.timestamp)}] [${tag}] ${message}`;
      // eslint-disable-next-line no-console
      console[level === 'debug' ? 'log' : level](line, ...(data !== undefined ? [data] : []));
    }
    for (const listener of this.listeners) {
      listener(entry);
    }
    return entry;
  }

  debug(tag: string, message: string, data?: unknown) {
    return this.log('debug', tag, message, data);
  }

  info(tag: string, message: string, data?: unknown) {
    return this.log('info', tag, message, data);
  }

  warn(tag: string, message: string, data?: unknown) {
    return this.log('warn', tag, message, data);
  }

  error(tag: string, message: string, data?: unknown) {
    return this.log('error', tag, message, data);
  }

  /** Oldest → newest snapshot copy of the buffer. */
  getEntries(): LogEntry[] {
    return [...this.store.getState().entries];
  }

  /** The underlying Zustand vanilla store, for reactive bindings via `useStore`. */
  getStore(): StoreApi<LogState> {
    return this.store;
  }

  /** Notifies on every new entry; returns an unsubscribe function. */
  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  clear() {
    this.store.setState({ entries: [] });
  }
}

/** HH:MM:SS.mmm for on-screen timestamps. */
export function formatLogTime(timestamp: number): string {
  const d = new Date(timestamp);
  const pad = (n: number, width = 2) => String(n).padStart(width, '0');
  return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}.${pad(d.getMilliseconds(), 3)}`;
}

/** App-wide logger instance. */
export const logger = new Logger();
