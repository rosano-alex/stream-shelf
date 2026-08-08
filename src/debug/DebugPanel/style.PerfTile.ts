import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create((theme) => ({
  perfTile: {
    minWidth: 150,
    backgroundColor: theme.colors.surfaceRaised,
    borderRadius: theme.radius.md,
    paddingVertical: theme.spacing(1.5),
    paddingHorizontal: theme.spacing(2),
  },
  perfValue: (alert: boolean) => ({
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
