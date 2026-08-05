import React, { useCallback } from 'react';
import { FlatList, Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import type { Movie, Rail as RailModel } from '../api/types';
import { MovieCard } from './MovieCard';

interface RailProps {
  rail: RailModel;
  onSelectMovie: (movie: Movie) => void;
  onFocusMovie?: (movie: Movie) => void;
  /** Give the very first card initial focus (first rail on Home). */
  hasTVPreferredFocus?: boolean;
}

/** One horizontal shelf of posters with its heading. */
export function Rail({ rail, onSelectMovie, onFocusMovie, hasTVPreferredFocus }: RailProps) {
  const renderItem = useCallback(
    ({ item, index }: { item: Movie; index: number }) => (
      <MovieCard
        movie={item}
        onPress={onSelectMovie}
        onFocusMovie={onFocusMovie}
        hasTVPreferredFocus={hasTVPreferredFocus && index === 0}
      />
    ),
    [onSelectMovie, onFocusMovie, hasTVPreferredFocus],
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{rail.title}</Text>
      <FlatList
        horizontal
        data={rail.movies}
        keyExtractor={(movie) => movie.id}
        renderItem={renderItem}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        // Focus-driven scrolling on TV jumps between offscreen items; keep
        // everything mounted so the focus engine can always find a target.
        initialNumToRender={rail.movies.length}
        testID={`rail-${rail.id}`}
      />
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    marginBottom: theme.spacing(4.5),
  },
  title: {
    ...theme.typography.railTitle,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing(2),
    marginLeft: theme.spacing(6),
  },
  listContent: {
    paddingHorizontal: theme.spacing(6),
    paddingVertical: theme.spacing(1.5),
  },
}));
