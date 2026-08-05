import React, { useEffect, useMemo, useState } from 'react';
import { FlatList, Platform, Pressable, Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { FocusButton } from '../components/FocusButton';
import {
  Logger,
  formatLogTime,
  logger as defaultLogger,
  type LogEntry,
  type LogLevel,
} from '../logging/logger';

const MONO = Platform.select({ ios: 'Menlo', android: 'monospace', default: 'monospace' });

export type DebugTab = 'logs' | 'network';

interface DebugPanelProps {
  visible: boolean;
  onClose: () => void;
  /** Injectable for tests; defaults to the app-wide logger. */
  log?: Logger;
}

/**
 * Hidden diagnostics overlay. Shows the logging framework's trace buffer
 * live (newest first) and a network-errors view; fully remote-navigable.
 */
export function DebugPanel({ visible, onClose, log = defaultLogger }: DebugPanelProps) {
  const [tab, setTab] = useState<DebugTab>('logs');
  const [entries, setEntries] = useState<LogEntry[]>(() => log.getEntries());

  useEffect(() => {
    if (!visible) return;
    setEntries(log.getEntries());
    return log.subscribe(() => setEntries(log.getEntries()));
  }, [visible, log]);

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
          </View>
          <FocusButton label="Close" variant="secondary" onPress={onClose} testID="debug-close" />
        </View>

        {shown.length === 0 ? (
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
}));
