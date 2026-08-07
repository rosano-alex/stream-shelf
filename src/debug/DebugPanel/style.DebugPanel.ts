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
    width: '65.5%',
    height: '46.8%',
    backgroundColor: 'rgba(18, 20, 29, 0.85)',
    borderRadius: theme.radius.lg,
    // Brighter, thicker edge so the panel reads as a distinct surface.
    borderWidth: 2,
    borderColor: 'rgba(154, 161, 176, 0.55)',
    padding: theme.spacing(3),
    // Lifts the panel off the app behind it.
    shadowColor: '#000',
    shadowOpacity: 0.65,
    shadowRadius: 28,
    shadowOffset: { width: 0, height: 16 },
    elevation: 24,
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
    alignItems: 'center',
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
