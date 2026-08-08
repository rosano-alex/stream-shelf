import React, { useMemo } from 'react';
import { FlatList, Text, View } from 'react-native';
import { useStore } from 'zustand';

import { FocusButton } from '../../components/FocusButton';
import { logger as defaultLogger, type Logger } from '../../logging/logger';
import { perfMonitor as defaultPerfMonitor, type PerfMonitor } from '../../logging/performance';
import { useDebugStore } from '../../store/debugStore';
import { LogRow } from './LogRow';
import { PerformanceTab } from './PerformanceTab';
import { styles } from './style.DebugPanel';
import { TabButton } from './TabButton';

interface DebugPanelProps {
  /** Injectable for tests; default to the app-wide instances. */
  log?: Logger;
  perf?: PerfMonitor;
}

/**
 * Hidden diagnostics overlay. Visibility and the active tab live in the
 * Zustand debug store (opened by the remote sequence trigger, closed by its
 * own Close button); the Logs/Network/Performance tabs bind directly to the
 * logger's and perf monitor's Zustand-backed state via `useStore`, so no
 * manual subscribe/useEffect bookkeeping is needed here.
 */
export function DebugPanel({ log = defaultLogger, perf = defaultPerfMonitor }: DebugPanelProps) {
  const visible = useDebugStore((state) => state.visible);
  const tab = useDebugStore((state) => state.activeTab);
  const setTab = useDebugStore((state) => state.setTab);
  const close = useDebugStore((state) => state.close);

  const entries = useStore(log.getStore(), (state) => state.entries);
  const snapshot = useStore(perf.getStore());

  const shown = useMemo(() => {
    const filtered =
      tab === 'network' ? entries.filter((entry) => entry.tag === 'network') : entries;
    return [...filtered].reverse(); // newest first
  }, [entries, tab]);

  if (!visible) return null;

  return (
    <View style={styles.backdrop} testID="debug-panel">
      <View style={styles.panel}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>Diagnostics</Text>
          <View style={styles.tabRow}>
            <TabButton
              label="Logs"
              active={tab === 'logs'}
              onPress={() => setTab('logs')}
              hasTVPreferredFocus
              testID="debug-tab-logs"
            />
            <TabButton
              label="Network"
              active={tab === 'network'}
              onPress={() => setTab('network')}
              testID="debug-tab-network"
            />
            <TabButton
              label="Performance"
              active={tab === 'performance'}
              onPress={() => setTab('performance')}
              testID="debug-tab-performance"
            />
          </View>
          <FocusButton label="Close" variant="secondary" onPress={close} testID="debug-close" />
        </View>

        {tab === 'performance' ? (
          <PerformanceTab snapshot={snapshot} />
        ) : shown.length === 0 ? (
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyText} testID="debug-empty">
              {tab === 'network'
                ? 'No network errors recorded. The simulated API fails ~15% of the time — keep browsing.'
                : 'No log entries yet.'}
            </Text>
          </View>
        ) : (
          <FlatList
            data={shown}
            keyExtractor={(entry) => String(entry.id)}
            renderItem={({ item }) => <LogRow entry={item} />}
            style={styles.list}
            contentContainerStyle={styles.listContent}
            testID={`debug-list-${tab}`}
          />
        )}
      </View>
    </View>
  );
}
