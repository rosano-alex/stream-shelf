import { Platform } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import type { LogLevel } from '../../logging/logger';

const MONO = Platform.select({ ios: 'Menlo', android: 'monospace', default: 'monospace' });

const LEVEL_COLORS: Record<LogLevel, string> = {
  debug: '#9BA1B0',
  info: '#6FB7FF',
  warn: '#FFB84D',
  error: '#FF5C5C',
};

export const styles = StyleSheet.create((theme) => ({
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
