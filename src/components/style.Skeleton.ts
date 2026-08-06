import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create((theme) => ({
  block: {
    backgroundColor: theme.colors.skeletonBase,
  },
  railTitle: {
    marginBottom: theme.spacing(2),
    marginLeft: theme.spacing(6),
  },
  row: {
    flexDirection: 'row',
    paddingLeft: theme.spacing(6),
    marginBottom: theme.spacing(5),
  },
  poster: {
    marginRight: theme.spacing(2.5),
  },
}));
