import React, { useEffect, useRef } from 'react';
import { Animated, type DimensionValue } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { darkTheme } from '../unistyles';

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

/** Skeleton for one horizontal rail: heading stub + a row of poster stubs. */
export function SkeletonRail() {
  return (
    <>
      <SkeletonBlock width={220} height={22} style={styles.railTitle} />
      <SkeletonRow />
    </>
  );
}

function SkeletonRow() {
  return (
    <Animated.View style={styles.row}>
      {Array.from({ length: 6 }).map((_, index) => (
        <SkeletonBlock
          key={index}
          width={darkTheme.card.posterWidth}
          height={darkTheme.card.posterHeight}
          radius={12}
          style={styles.poster}
        />
      ))}
    </Animated.View>
  );
}

const styles = StyleSheet.create((theme) => ({
  block: {
    backgroundColor: theme.colors.skeletonBase,
  },
  railTitle: {
    marginBottom: theme.spacing(2),
    marginLeft: theme.spacing(6),
  },
  row: {
    flexDirection: 'row',
    paddingLeft: theme.spacing(6),
    marginBottom: theme.spacing(5),
  },
  poster: {
    marginRight: theme.spacing(2.5),
  },
}));
