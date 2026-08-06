import React, { useCallback, useRef, useState } from 'react';
import { Animated, Pressable, Text, View } from 'react-native';

import { styles } from './style.FocusButton';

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
