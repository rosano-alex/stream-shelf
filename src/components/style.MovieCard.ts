import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create((theme) => ({
  pressable: {
    marginRight: theme.spacing(2.5),
  },
  cardWrap: {
    width: theme.card.posterWidth,
  },
  posterFrame: (focused: boolean) => ({
    borderRadius: 12,
    overflow: 'hidden' as const,
    borderWidth: 3,
    borderColor: focused ? theme.colors.accent : 'transparent',
    backgroundColor: theme.colors.surface,
    // Hot pink halo when focused; quiet black drop shadow otherwise.
    shadowColor: focused ? theme.colors.accent : '#000',
    shadowOpacity: focused ? 0.9 : 0.35,
    shadowRadius: focused ? 26 : 8,
    shadowOffset: { width: 0, height: focused ? 0 : 8 },
    elevation: focused ? 14 : 4,
  }),
  poster: {
    width: '100%',
    height: theme.card.posterHeight,
  },
  title: (focused: boolean) => ({
    marginTop: theme.spacing(1.25),
    fontSize: 15,
    fontWeight: '600' as const,
    color: focused ? theme.colors.textPrimary : theme.colors.textSecondary,
  }),
  meta: (focused: boolean) => ({
    marginTop: 2,
    fontSize: 13,
    color: focused ? theme.colors.textSecondary : theme.colors.textTertiary,
  }),
}));
