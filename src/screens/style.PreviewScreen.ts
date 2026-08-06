import { StyleSheet } from 'react-native';

import { theme } from '../theme';

export const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#000',
  },
  video: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  // `top` is applied by the screen, which adds the safe-area inset.
  topBar: {
    position: 'absolute',
    left: theme.spacing(4),
    right: theme.spacing(4),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing(3),
  },
  title: {
    ...theme.typography.title,
    fontSize: 22,
    color: theme.colors.textPrimary,
    flexShrink: 1,
    textShadowColor: 'rgba(0,0,0,0.8)',
    textShadowRadius: 8,
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing(2),
  },
  loadingText: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
  },
  // `bottom` is applied by the screen, which adds the safe-area inset.
  errorBack: {
    position: 'absolute',
    alignSelf: 'center',
  },
});
