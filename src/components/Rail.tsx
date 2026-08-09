import React, { useCallback } from 'react';
import { FlatList, Text, View } from 'react-native';

import type { Movie } from '../api/types';
import { MovieCard } from './MovieCard';
import type { RailProps } from './RailProps';
import { styles } from './style.Rail';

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
