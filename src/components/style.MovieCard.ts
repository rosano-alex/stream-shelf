import { StyleSheet, type TextStyle, type ViewStyle } from 'react-native';

import { theme } from '../theme';

const staticStyles = StyleSheet.create({
  pressable: {
    marginRight: theme.spacing(2.5),
  },
  cardWrap: {
    width: theme.card.posterWidth,
  },
  poster: {
    width: '100%',
    height: theme.card.posterHeight,
  },
});

/** Static styles plus the focus-dependent ones, which must stay functions. */
export const styles = {
  ...staticStyles,
  posterFrame: (focused: boolean): ViewStyle => ({
    borderRadius: 12,
    overflow: 'hidden',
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
  title: (focused: boolean): TextStyle => ({
    marginTop: theme.spacing(1.25),
    fontSize: 15,
    fontWeight: '600',
    color: focused ? theme.colors.textPrimary : theme.colors.textSecondary,
  }),
  meta: (focused: boolean): TextStyle => ({
    marginTop: 2,
    fontSize: 13,
    color: focused ? theme.colors.textSecondary : theme.colors.textTertiary,
  }),
};
