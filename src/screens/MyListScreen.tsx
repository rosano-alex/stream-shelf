import React, { useCallback } from 'react';
import { FlatList, Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import type { Movie } from '../api/types';
import { FocusButton } from '../components/FocusButton';
import { MovieCard } from '../components/MovieCard';
import { SkeletonRail } from '../components/Skeleton';
import { EmptyState } from '../components/StateViews';
import { useMyListStore } from '../store/myListStore';
import type { RootScreenProps } from '../navigation/types';

const NUM_COLUMNS = 6;

export function MyListScreen({ navigation }: RootScreenProps<'MyList'>) {
  const items = useMyListStore((state) => state.items);
  const isHydrated = useMyListStore((state) => state.isHydrated);

  const openDetails = useCallback(
    (movie: Movie) => navigation.navigate('Details', { movieId: movie.id }),
    [navigation],
  );

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <Text style={styles.title}>My List</Text>
        <FocusButton
          label="Back"
          variant="secondary"
          onPress={() => navigation.goBack()}
          testID="back-button"
        />
      </View>

      {!isHydrated && (
        <View testID="my-list-skeleton">
          <SkeletonRail />
        </View>
      )}

      {isHydrated && items.length === 0 && (
        <EmptyState
          title="Your list is empty"
          message="Browse the catalog and press Select on any title to keep it here for later."
          actionLabel="Browse Movies"
          onAction={() => navigation.goBack()}
        />
      )}

      {isHydrated && items.length > 0 && (
        <FlatList
          data={items}
          key={`grid-${NUM_COLUMNS}`}
          numColumns={NUM_COLUMNS}
          keyExtractor={(movie) => movie.id}
          contentContainerStyle={styles.gridContent}
          columnWrapperStyle={styles.gridRow}
          renderItem={({ item, index }) => (
            <MovieCard
              movie={item}
              onPress={openDetails}
              hasTVPreferredFocus={index === 0}
            />
          )}
          testID="my-list-grid"
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create((theme, rt) => ({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
    paddingTop: rt.insets.top + theme.spacing(3),
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing(6),
    marginBottom: theme.spacing(3),
  },
  title: {
    ...theme.typography.hero,
    fontSize: 38,
    color: theme.colors.textPrimary,
  },
  gridContent: {
    paddingHorizontal: theme.spacing(6),
    paddingBottom: theme.spacing(8),
  },
  gridRow: {
    marginBottom: theme.spacing(3),
  },
}));
