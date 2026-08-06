import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create((theme) => ({
  button: (variant: 'primary' | 'secondary', focused: boolean) => ({
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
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
  label: (variant: 'primary' | 'secondary', focused: boolean) => ({
    ...theme.typography.button,
    color:
      variant === 'primary' && !focused ? theme.colors.accent : theme.colors.textPrimary,
  }),
  icon: (variant: 'primary' | 'secondary', focused: boolean) => ({
    fontSize: 18,
    color:
      variant === 'primary' && !focused ? theme.colors.accent : theme.colors.textPrimary,
  }),
}));
