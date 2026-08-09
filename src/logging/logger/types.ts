import type { StoreApi } from 'zustand/vanilla';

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

export interface LogState {
  entries: LogEntry[];
}

export type LogListener = (entry: LogEntry) => void;

export interface LoggerOptions {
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
  subscribe(listener: LogListener): () => void;
  clear(): void;
}
