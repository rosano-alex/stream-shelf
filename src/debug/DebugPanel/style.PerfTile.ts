import { StyleSheet, type TextStyle } from 'react-native';

import { theme } from '../../theme';

const staticStyles = StyleSheet.create({
  perfTile: {
    minWidth: 150,
    backgroundColor: theme.colors.surfaceRaised,
    borderRadius: theme.radius.md,
    paddingVertical: theme.spacing(1.5),
    paddingHorizontal: theme.spacing(2),
  },
  perfLabel: {
    fontSize: 13,
    color: theme.colors.textSecondary,
    marginTop: 2,
  },
});

export const styles = {
  ...staticStyles,
  perfValue: (alert: boolean): TextStyle => ({
    fontSize: 24,
    fontWeight: '700',
    color: alert ? theme.colors.danger : theme.colors.textPrimary,
  }),
};
