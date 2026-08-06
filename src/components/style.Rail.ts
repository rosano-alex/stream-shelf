import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create((theme) => ({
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
}));
