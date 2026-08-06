import { StyleSheet } from 'react-native';

import { theme } from '../theme';

export const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing(4.5),
  },
  title: {
    ...theme.typography.railTitle,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing(2),
    marginLeft: theme.spacing(6),
  },
  listContent: {
    paddingHorizontal: theme.spacing(6),
    paddingVertical: theme.spacing(1.5),
  },
});
