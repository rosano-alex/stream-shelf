import { StyleSheet } from 'react-native';

import { theme } from '../../theme';

/** Shared by ErrorState and EmptyState — same full-bleed centered layout. */
export const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: theme.spacing(8),
  },
  glyph: {
    fontSize: 56,
    marginBottom: theme.spacing(2),
  },
  title: {
    ...theme.typography.title,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing(1),
    textAlign: 'center',
  },
  message: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    maxWidth: 560,
  },
  action: {
    marginTop: theme.spacing(3.5),
  },
});
