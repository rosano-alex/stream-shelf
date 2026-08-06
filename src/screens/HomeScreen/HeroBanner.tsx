import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Text, View } from 'react-native';

import type { Movie } from '../../api/types';
import { formatRuntime } from '../../utils/formatRuntime';
import { styles } from './style.HeroBanner';

/** Banner for the currently focused/first movie, shown above the rails. */
export function HeroBanner({ movie }: { movie: Movie | null }) {
  return (
    <View style={styles.hero} testID="home-hero">
      {movie && (
        <>
          <Text style={styles.heroTitle} numberOfLines={1}>
            {movie.title}
          </Text>
          <Text style={styles.heroMeta}>
            {movie.year}  ·  {formatRuntime(movie.runtimeMinutes)}  ·  {movie.certificate}
          </Text>
          <Text style={styles.heroDescription} numberOfLines={3}>
            {movie.description}
          </Text>
        </>
      )}
      <LinearGradient
        colors={['transparent', 'rgba(23, 25, 32, 0.7)']}
        style={styles.heroFade}

        pointerEvents="none"
      />
    </View>
  );
}
