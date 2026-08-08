import { Platform } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import type { LogLevel } from '../logging/logger';

const MONO = Platform.select({ ios: 'Menlo', android: 'monospace', default: 'monospace' });

const LEVEL_COLORS: Record<LogLevel, string> = {
  debug: '#9BA1B0',
  info: '#6FB7FF',
  warn: '#FFB84D',
  error: '#FF5C5C',
};

export const styles = StyleSheet.create((theme) => ({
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
    width: '51.6%',
    height: '46.8%',
    backgroundColor: 'rgba(18, 20, 29, 0.3)',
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
