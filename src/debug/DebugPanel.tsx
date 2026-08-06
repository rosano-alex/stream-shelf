import React, { useMemo, useState } from 'react';
import { FlatList, Platform, Pressable, Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { useStore } from 'zustand';

import { FocusButton } from '../components/FocusButton';
import {
  Logger,
  formatLogTime,
  logger as defaultLogger,
  type LogEntry,
  type LogLevel,
} from '../logging/logger';
import {
  PerfMonitor,
  formatUptime,
  perfMonitor as defaultPerfMonitor,
  type PerfSnapshot,
} from '../logging/performance';
import { useDebugStore, type DebugTab } from '../store/debugStore';

export type { DebugTab };

const MONO = Platform.select({ ios: 'Menlo', android: 'monospace', default: 'monospace' });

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

const LEVEL_COLORS: Record<LogLevel, string> = {
  debug: '#9BA1B0',
  info: '#6FB7FF',
  warn: '#FFB84D',
  error: '#FF5C5C',
};

const styles = StyleSheet.create((theme) => ({
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
  panel: {
    width: '86%',
    height: '78%',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.surfaceRaised,
    padding: theme.spacing(3),
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing(3),
    marginBottom: theme.spacing(2),
  },
  title: {
    ...theme.typography.title,
    fontSize: 24,
    color: theme.colors.textPrimary,
    marginRight: theme.spacing(1),
  },
  tabRow: {
    flexDirection: 'row',
    gap: theme.spacing(1),
    flex: 1,
  },
  tab: (active: boolean, focused: boolean) => ({
    paddingVertical: theme.spacing(1),
    paddingHorizontal: theme.spacing(2.5),
    borderRadius: theme.radius.pill,
    borderWidth: 2,
    borderColor: focused ? theme.colors.focusRing : 'transparent',
    backgroundColor: active ? theme.colors.accentSoft : theme.colors.surfaceRaised,
  }),
  tabLabel: (active: boolean) => ({
    fontSize: 16,
    fontWeight: '700' as const,
    color: active ? theme.colors.accent : theme.colors.textSecondary,
  }),
  emptyWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    maxWidth: 520,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingBottom: theme.spacing(1),
  },
  row: (focused: boolean) => ({
    flexDirection: 'row' as const,
    alignItems: 'baseline' as const,
    gap: theme.spacing(1.5),
    paddingVertical: theme.spacing(0.75),
    paddingHorizontal: theme.spacing(1),
    borderRadius: theme.radius.sm,
    backgroundColor: focused ? theme.colors.surfaceRaised : 'transparent',
  }),
  rowTime: {
    fontFamily: MONO,
    fontSize: 13,
    color: theme.colors.textTertiary,
  },
  rowLevel: (level: LogLevel) => ({
    fontFamily: MONO,
    fontSize: 13,
    fontWeight: '700' as const,
    color: LEVEL_COLORS[level],
    width: 52,
  }),
  rowTag: {
    fontFamily: MONO,
    fontSize: 13,
    color: theme.colors.textSecondary,
    width: 90,
  },
  rowMessage: {
    fontFamily: MONO,
    fontSize: 13,
    color: theme.colors.textPrimary,
    flex: 1,
  },
  perfWrap: {
    flex: 1,
    paddingTop: theme.spacing(1),
  },
  perfSection: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    textTransform: 'uppercase',
    marginBottom: theme.spacing(1.5),
    marginTop: theme.spacing(1),
  },
  perfGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing(1.5),
    marginBottom: theme.spacing(2),
  },
  perfTile: {
    minWidth: 150,
    backgroundColor: theme.colors.surfaceRaised,
    borderRadius: theme.radius.md,
    paddingVertical: theme.spacing(1.5),
    paddingHorizontal: theme.spacing(2),
  },
  perfValue: (alert: boolean) => ({
    fontFamily: MONO,
    fontSize: 24,
    fontWeight: '700' as const,
    color: alert ? theme.colors.danger : theme.colors.textPrimary,
  }),
  perfLabel: {
    fontSize: 13,
    color: theme.colors.textSecondary,
    marginTop: 2,
  },
}));
