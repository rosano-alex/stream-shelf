import { create } from 'zustand';

import { logger } from '../logging/logger';

export type DebugTab = 'logs' | 'network' | 'performance';

interface DebugState {
  visible: boolean;
  activeTab: DebugTab;
  open: () => void;
  close: () => void;
  setTab: (tab: DebugTab) => void;
}

/**
 * Controls the hidden diagnostics overlay: visibility and the active tab.
 * A global store rather than component state so the remote-sequence
 * trigger (in AppRoot) and the panel's own Close button can both drive it
 * without prop drilling.
 */
export const useDebugStore = create<DebugState>((set) => ({
  visible: false,
  activeTab: 'logs',
  open: () => {
    logger.info('debug', 'Debug panel opened via remote sequence');
    set({ visible: true });
  },
  close: () => {
    logger.info('debug', 'Debug panel closed');
    set({ visible: false });
  },
  setTab: (tab) => set({ activeTab: tab }),
}));
