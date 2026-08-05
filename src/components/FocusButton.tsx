import React, { useCallback, useRef, useState } from 'react';
import { Animated, Pressable, Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

interface FocusButtonProps {
  label: string;
  onPress: () => void;
  /** Filled accent button vs. quiet outline button. */
  variant?: 'primary' | 'secondary';
  hasTVPreferredFocus?: boolean;
  icon?: string;
  testID?: string;
}

/**
 * Remote-friendly button: scales up and shows a bright ring while focused so
 * the "cursor" is always obvious from across the room. Focus events fire on
 * tvOS/Android TV D-pads; on touch/pointer platforms it degrades to a
 * regular pressable.
 */
export function FocusButton({
  label,
  onPress,
  variant = 'primary',
  hasTVPreferredFocus,
  icon,
  testID,
}: FocusButtonProps) {
  const [focused, setFocused] = useState(false);
  const scale = useRef(new Animated.Value(1)).current;

  const animateTo = useCallback(
    (value: number) => {
      Animated.spring(scale, {
        toValue: value,
        useNativeDriver: true,
        speed: 24,
        bounciness: 4,
      }).start();
    },
    [scale],
  );

  const handleFocus = useCallback(() => {
    setFocused(true);
    animateTo(1.08);
  }, [animateTo]);

  const handleBlur = useCallback(() => {
    setFocused(false);
    animateTo(1);
  }, [animateTo]);

  return (
    <Pressable
      focusable
      hasTVPreferredFocus={hasTVPreferredFocus}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onPress={onPress}
      accessibilityRole="button"
      testID={testID}
    >
      <Animated.View style={{ transform: [{ scale }] }}>
        <View style={styles.button(variant, focused)}>
          {icon ? <Text style={styles.icon(variant, focused)}>{icon}</Text> : null}
          <Text style={styles.label(variant, focused)}>{label}</Text>
        </View>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create((theme) => ({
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
