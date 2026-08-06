import React from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useMovieQuery } from '../../api/queries';
import { SkeletonBlock } from '../../components/Skeleton';
import { ErrorState } from '../../components/StateViews';
import type { RootScreenProps } from '../../navigation/types';
import { useMyListStore } from '../../store/myListStore';
import { MovieDetails } from './MovieDetails';
import { styles } from './styles';

export function DetailsScreen({ route, navigation }: RootScreenProps<'Details'>) {
  const insets = useSafeAreaInsets();
  const { movieId } = route.params;
  const { status, data: movie, error, refetch } = useMovieQuery(movieId);

  // Select the derived boolean (not the `isSaved` function itself) so this
  // component re-renders when the saved state for THIS movie actually


  const saved = useMyListStore((state) => state.isSaved(movieId));
  const toggleMyList = useMyListStore((state) => state.toggle);

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      {status === 'pending' && (
        <View style={styles.body} testID="details-skeleton">
          <SkeletonBlock width={300} height={450} radius={16} />
          <View style={styles.info}>
            <SkeletonBlock width={420} height={40} radius={8} />
            <SkeletonBlock width={260} height={18} radius={6} style={styles.skeletonGap} />
            <SkeletonBlock width={'100%'} height={16} radius={6} style={styles.skeletonGap} />
            <SkeletonBlock width={'92%'} height={16} radius={6} style={styles.skeletonGapSmall} />
            <SkeletonBlock width={'96%'} height={16} radius={6} style={styles.skeletonGapSmall} />
            <SkeletonBlock width={200} height={52} radius={26} style={styles.skeletonGap} />
          </View>
        </View>
      )}

      {status === 'error' && (
        <ErrorState
          message={error instanceof Error ? error.message : 'Could not load this title.'}
          onRetry={() => refetch()}
        />
      )}

      {status === 'success' && (
        <MovieDetails
          movie={movie}
          saved={saved}
          onToggleSaved={() => toggleMyList(movie)}
          onBack={() => navigation.goBack()}
          onShowPreview={() =>
            navigation.navigate('Preview', { title: movie.title, videoUrl: movie.previewUrl })
          }
        />
      )}
    </View>
  );
}
