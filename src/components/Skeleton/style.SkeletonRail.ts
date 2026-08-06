import { StyleSheet } from 'react-native';

import { theme } from '../../theme';

export const styles = StyleSheet.create({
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
});
