import type { TextStyle, ViewStyle } from 'react-native';

import { theme } from '../../theme';

/**
 * Tab chips sit on the translucent panel, whose background is close to
 * `surfaceRaised` — so they use their own slate tone to read as distinct
 * controls rather than blending into the panel.
 */
const TAB_BACKGROUND = '#2C3444';
const TAB_BACKGROUND_ACTIVE = 'rgba(255, 105, 180, 0.28)';

/** Active/focus dependent, so these stay functions rather than StyleSheet entries. */
export const styles = {
  tab: (active: boolean, focused: boolean): ViewStyle => ({
    paddingVertical: theme.spacing(1),
    paddingHorizontal: theme.spacing(2.5),
    borderRadius: theme.radius.pill,
    borderWidth: 2,
    borderColor: focused ? theme.colors.focusRing : 'transparent',
    backgroundColor: active ? TAB_BACKGROUND_ACTIVE : TAB_BACKGROUND,
  }),
  tabLabel: (active: boolean): TextStyle => ({
    fontSize: 16,
    fontWeight: '700',
    color: active ? theme.colors.accent : theme.colors.textSecondary,
  }),
};
