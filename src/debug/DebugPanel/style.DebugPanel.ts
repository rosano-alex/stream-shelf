import { StyleSheet } from 'react-native';

import { theme } from '../../theme';

export const styles = StyleSheet.create({
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
  panel: {
    width: '51.6%',
    height: '46.8%',
    backgroundColor: 'rgba(18, 20, 29, 0.7)',
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.surfaceRaised,
    padding: theme.spacing(3),
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing(3),
    marginBottom: theme.spacing(2),
  },
  title: {
    ...theme.typography.title,
    fontSize: 24,
    color: theme.colors.textPrimary,
    marginRight: theme.spacing(1),
  },
  tabRow: {
    flexDirection: 'row',
    gap: theme.spacing(1),
    flex: 1,
  },
  emptyWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    maxWidth: 520,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingBottom: theme.spacing(1),
  },
});
