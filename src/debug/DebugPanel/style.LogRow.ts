import { Platform, StyleSheet, type TextStyle, type ViewStyle } from 'react-native';

import type { LogLevel } from '../../logging/logger';
import { theme } from '../../theme';

const MONO = Platform.select({ ios: 'Menlo', android: 'monospace', default: 'monospace' });

const LEVEL_COLORS: Record<LogLevel, string> = {
  debug: '#9BA1B0',
  info: '#6FB7FF',
  warn: '#FFB84D',
  error: '#FF5C5C',
};

const staticStyles = StyleSheet.create({
  rowTime: {
    fontFamily: MONO,
    fontSize: 13,
    color: theme.colors.textTertiary,
  },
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
});

export const styles = {
  ...staticStyles,
  row: (focused: boolean): ViewStyle => ({
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: theme.spacing(1.5),
    paddingVertical: theme.spacing(0.75),
    paddingHorizontal: theme.spacing(1),
    borderRadius: theme.radius.sm,
    backgroundColor: focused ? theme.colors.surfaceRaised : 'transparent',
  }),
  rowLevel: (level: LogLevel): TextStyle => ({
    fontFamily: MONO,
    fontSize: 13,
    fontWeight: '700',
    color: LEVEL_COLORS[level],
    width: 52,
  }),
};
