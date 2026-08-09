import type { Logger } from '../../logging/logger';
import type { PerfMonitor } from '../../logging/performance';

export interface DebugPanelProps {
  /** Injectable for tests; default to the app-wide instances. */
  log?: Logger;
  perf?: PerfMonitor;
}
