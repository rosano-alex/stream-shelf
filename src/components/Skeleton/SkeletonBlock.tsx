import React, { useEffect, useRef } from 'react';
import { Animated, type DimensionValue } from 'react-native';

import { styles } from './style.SkeletonBlock';

/**
 * Pulsing placeholder block. Composed by screens into full skeleton layouts
 * so content "shape" is visible while the catalog loads.
 */
export function SkeletonBlock({
  width,
  height,
  radius = 10,
  style,
}: {
  width: DimensionValue;
  height: number;
  radius?: number;
  style?: object;
}) {
  const pulse = useRef(new Animated.Value(0.45)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 0.45,
          duration: 700,
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [pulse]);

  return (
    <Animated.View
      testID="skeleton-block"
      style={[styles.block, { width, height, borderRadius: radius, opacity: pulse }, style]}
    />
  );
}
