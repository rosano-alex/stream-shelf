import type { TextStyle, ViewStyle } from 'react-native';

import { theme } from '../../theme';

/** Active/focus dependent, so these stay functions rather than StyleSheet entries. */
export const styles = {
  tab: (active: boolean, focused: boolean): ViewStyle => ({
    paddingVertical: theme.spacing(1),
    paddingHorizontal: theme.spacing(2.5),
    borderRadius: theme.radius.pill,
    borderWidth: 2,
    borderColor: focused ? theme.colors.focusRing : 'transparent',
    backgroundColor: active ? theme.colors.accentSoft : theme.colors.surfaceRaised,
  }),
  tabLabel: (active: boolean): TextStyle => ({
    fontSize: 16,
    fontWeight: '700',
    color: active ? theme.colors.accent : theme.colors.textSecondary,
  }),
};
