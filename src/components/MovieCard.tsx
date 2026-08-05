import React, { useCallback, useRef, useState } from 'react';
import { Animated, Image, Pressable, Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import type { Movie } from '../api/types';

interface MovieCardProps {
  movie: Movie;
  onPress: (movie: Movie) => void;
  /** Fired when the card gains D-pad focus; Home uses it to drive the hero. */
  onFocusMovie?: (movie: Movie) => void;
  hasTVPreferredFocus?: boolean;
}

/**
 * Poster card for rails. Focus feedback is deliberately loud (scale + white
 * ring + title brighten): on a TV the focused card *is* the pointer.
 */
export function MovieCard({
  movie,
  onPress,
  onFocusMovie,
  hasTVPreferredFocus,
}: MovieCardProps) {
  const [focused, setFocused] = useState(false);
  const scale = useRef(new Animated.Value(1)).current;

  const handleFocus = useCallback(() => {
    setFocused(true);
    onFocusMovie?.(movie);
    Animated.spring(scale, {
      toValue: 1.05,
      useNativeDriver: true,
      speed: 20,
      bounciness: 3,
    }).start();
  }, [movie, onFocusMovie, scale]);

  const handleBlur = useCallback(() => {
    setFocused(false);
    Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 24 }).start();
  }, [scale]);

  return (
    <Pressable
      focusable
      hasTVPreferredFocus={hasTVPreferredFocus}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onHoverIn={handleFocus}
      onHoverOut={handleBlur}
      onPress={() => onPress(movie)}
      accessibilityRole="button"
      accessibilityLabel={`${movie.title}, ${movie.year}`}
      testID={`movie-card-${movie.id}`}
      style={styles.pressable}
    >
      <Animated.View style={[styles.cardWrap, { transform: [{ scale }] }]}>
        <View style={styles.posterFrame(focused)}>
          <Image
            source={{ uri: movie.posterUrl }}
            style={styles.poster}
            resizeMode="cover"
          />
        </View>
        <Text numberOfLines={1} style={styles.title(focused)}>
          {movie.title}
        </Text>
        <Text style={styles.meta(focused)}>{movie.year}</Text>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create((theme) => ({
  pressable: {
    marginRight: theme.spacing(2.5),
  },
  cardWrap: {
    width: theme.card.posterWidth,
  },
  posterFrame: (focused: boolean) => ({
    borderRadius: 12,
    overflow: 'hidden' as const,
    borderWidth: 3,
    borderColor: focused ? theme.colors.accent : 'transparent',
    backgroundColor: theme.colors.surface,
    // Hot pink halo when focused; quiet black drop shadow otherwise.
    shadowColor: focused ? theme.colors.accent : '#000',
    shadowOpacity: focused ? 0.9 : 0.35,
    shadowRadius: focused ? 26 : 8,
    shadowOffset: { width: 0, height: focused ? 0 : 8 },
    elevation: focused ? 14 : 4,
  }),
  poster: {
    width: '100%',
    height: theme.card.posterHeight,
  },
  title: (focused: boolean) => ({
    marginTop: theme.spacing(1.25),
    fontSize: 15,
    fontWeight: '600' as const,
    color: focused ? theme.colors.textPrimary : theme.colors.textSecondary,
  }),
  meta: (focused: boolean) => ({
    marginTop: 2,
    fontSize: 13,
    color: focused ? theme.colors.textSecondary : theme.colors.textTertiary,
  }),
}));
