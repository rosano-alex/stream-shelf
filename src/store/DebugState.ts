import type { DebugTab } from './debugStore';

export interface DebugState {
  visible: boolean;
  activeTab: DebugTab;
  open: () => void;
  close: () => void;
  setTab: (tab: DebugTab) => void;
}
