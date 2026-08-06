import { StyleSheet } from 'react-native';

import { theme } from '../theme';

export const styles = StyleSheet.create({
  // `paddingTop` is applied by the screen, which adds the safe-area inset.
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing(6),
    marginBottom: theme.spacing(3),
  },
  title: {
    ...theme.typography.hero,
    fontSize: 38,
    color: theme.colors.textPrimary,
  },
  gridContent: {
    paddingHorizontal: theme.spacing(6),
    paddingBottom: theme.spacing(8),
  },
  gridRow: {
    marginBottom: theme.spacing(3),
  },
});
