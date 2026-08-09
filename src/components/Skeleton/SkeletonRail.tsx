import React from 'react';
import { Animated } from 'react-native';

import { darkTheme } from '../../unistyles';
import { SkeletonBlock } from './SkeletonBlock';
import { styles } from './style.SkeletonRail';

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
