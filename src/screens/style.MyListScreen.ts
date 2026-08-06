import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create((theme, rt) => ({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
    paddingTop: rt.insets.top + theme.spacing(3),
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
}));
