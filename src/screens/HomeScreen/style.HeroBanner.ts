import { StyleSheet } from 'react-native';

import { theme } from '../../theme';

export const styles = StyleSheet.create({
  hero: {
    minHeight: 190,
    justifyContent: 'flex-end',
    paddingHorizontal: theme.spacing(6),
    paddingVertical: theme.spacing(3),
    marginBottom: theme.spacing(1),
  },
  heroFade: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: -1,
  },
  heroTitle: {
    ...theme.typography.hero,
    color: theme.colors.textPrimary,

  },
  heroMeta: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing(1),
    textTransform: 'uppercase',
  },
  heroDescription: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing(1.5),
    maxWidth: 760,
  },
});
