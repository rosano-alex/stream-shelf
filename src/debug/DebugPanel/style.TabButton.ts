import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create((theme) => ({
  tab: (active: boolean, focused: boolean) => ({
    paddingVertical: theme.spacing(1),
    paddingHorizontal: theme.spacing(2.5),
    borderRadius: theme.radius.pill,
    borderWidth: 2,
    borderColor: focused ? theme.colors.focusRing : 'transparent',
    backgroundColor: active ? theme.colors.accentSoft : theme.colors.surfaceRaised,
  }),
  tabLabel: (active: boolean) => ({
    fontSize: 16,
    fontWeight: '700' as const,
    color: active ? theme.colors.accent : theme.colors.textSecondary,
  }),
}));
