import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import { useStore } from 'zustand';

import { FocusButton } from '../components/FocusButton';
import {
  Logger,
  formatLogTime,
  logger as defaultLogger,
  type LogEntry,
} from '../logging/logger';
import {
  PerfMonitor,
  formatUptime,
  perfMonitor as defaultPerfMonitor,
  type PerfSnapshot,
} from '../logging/performance';
import { useDebugStore, type DebugTab } from '../store/debugStore';
import { styles } from './style.DebugPanel';

export type { DebugTab };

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

function PerformanceTab({ snapshot }: { snapshot: PerfSnapshot }) {
  const { fps, requests } = snapshot;
  const showFps = (value: number | null) => (value === null ? '—' : `${value}`);
  const showMs = (value: number | null) => (value === null ? '—' : `${value} ms`);

  return (
    <View style={styles.perfWrap} testID="debug-perf">
      <Text style={styles.perfSection}>Runtime</Text>
      <View style={styles.perfGrid}>
        <PerfTile label="Uptime" value={formatUptime(snapshot.uptimeMs)} />
        <PerfTile label="FPS (now)" value={showFps(fps.current)} />
        <PerfTile label="FPS (avg 60s)" value={showFps(fps.average)} />
        <PerfTile label="FPS (min)" value={showFps(fps.min)} />
      </View>

      <Text style={styles.perfSection}>Catalog requests</Text>
      <View style={styles.perfGrid}>
        <PerfTile label="Total" value={`${requests.total}`} />
        <PerfTile label="Succeeded" value={`${requests.succeeded}`} />
        <PerfTile
          label="Failed"
          value={`${requests.failed}`}
          alert={requests.failed > 0}
        />
        <PerfTile
          label="Failure rate"
          value={`${Math.round(requests.failureRate * 100)}%`}
          alert={requests.failureRate > 0.25}
        />
        <PerfTile label="Avg latency" value={showMs(requests.averageDurationMs)} />
        <PerfTile label="Last latency" value={showMs(requests.lastDurationMs)} />
      </View>
    </View>
  );
}

function PerfTile({ label, value, alert }: { label: string; value: string; alert?: boolean }) {
  return (
    <View style={styles.perfTile}>
      <Text style={styles.perfValue(alert === true)}>{value}</Text>
      <Text style={styles.perfLabel}>{label}</Text>
    </View>
  );
}

function TabButton({
  label,
  active,
  onPress,
  hasTVPreferredFocus,
  testID,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
  hasTVPreferredFocus?: boolean;
  testID?: string;
}) {
  const [focused, setFocused] = useState(false);
  return (
    <Pressable
      focusable
      hasTVPreferredFocus={hasTVPreferredFocus}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      onPress={onPress}
      accessibilityRole="tab"
      testID={testID}
    >
      <View style={styles.tab(active, focused)}>
        <Text style={styles.tabLabel(active)}>{label}</Text>
      </View>
    </Pressable>
  );
}

/** Focusable so the D-pad can walk (and scroll) the list on TV. */
function LogRow({ entry }: { entry: LogEntry }) {
  const [focused, setFocused] = useState(false);
  return (
    <Pressable
      focusable
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    >
      <View style={styles.row(focused)}>
        <Text style={styles.rowTime}>{formatLogTime(entry.timestamp)}</Text>
        <Text style={styles.rowLevel(entry.level)}>{entry.level.toUpperCase()}</Text>
        <Text style={styles.rowTag}>{entry.tag}</Text>
        <Text style={styles.rowMessage} numberOfLines={2}>
          {entry.message}
        </Text>
      </View>
    </Pressable>
  );
}
