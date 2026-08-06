import type { TextStyle, ViewStyle } from 'react-native';

import { theme } from '../theme';

type Variant = 'primary' | 'secondary';

/**
 * Focus-dependent styles stay plain functions — RN's StyleSheet.create only
 * accepts static objects, and these change on every focus/blur.
 */
export const styles = {
  button: (variant: Variant, focused: boolean): ViewStyle => ({
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing(1.25),
    paddingVertical: theme.spacing(1.75),
    paddingHorizontal: theme.spacing(4),
    borderRadius: theme.radius.pill,
    borderWidth: 2,
    borderColor: focused ? theme.colors.focusRing : 'transparent',
    backgroundColor:
      variant === 'primary'
        ? focused
          ? theme.colors.accent
          : theme.colors.accentSoft
        : focused
          ? theme.colors.surfaceRaised
          : theme.colors.surface,
  }),
  label: (variant: Variant, focused: boolean): TextStyle => ({
    ...theme.typography.button,
    color:
      variant === 'primary' && !focused ? theme.colors.accent : theme.colors.textPrimary,
  }),
  icon: (variant: Variant, focused: boolean): TextStyle => ({
    fontSize: 18,
    color:
      variant === 'primary' && !focused ? theme.colors.accent : theme.colors.textPrimary,
  }),
};
