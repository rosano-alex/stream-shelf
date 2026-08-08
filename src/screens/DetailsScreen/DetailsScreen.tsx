import React from 'react';
import { View } from 'react-native';

import { useMovieQuery, usePreviewMutation } from '../../api/queries';
import { SkeletonBlock } from '../../components/Skeleton';
import { ErrorState } from '../../components/StateViews';
import type { RootScreenProps } from '../../navigation/types';
import { useMyListStore } from '../../store/myListStore';
import { MovieDetails } from './MovieDetails';
import { styles } from './styles';

export function DetailsScreen({ route, navigation }: RootScreenProps<'Details'>) {
  const { movieId } = route.params;
  const { status, data: movie, error, refetch } = useMovieQuery(movieId);
  // KinoCheck resolves the real trailer; falls back to the bundled clip when
  // unavailable — see resolvePreview in ../../api/trailers.
  const previewMutation = usePreviewMutation();
  // Select the derived boolean (not the `isSaved` function itself) so this
  // component re-renders when the saved state for THIS movie actually
  // flips — selecting a stable function reference wouldn't re-render.
  const saved = useMyListStore((state) => state.isSaved(movieId));
  const toggleMyList = useMyListStore((state) => state.toggle);

  return (
    <View style={styles.root}>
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
          resolvingPreview={previewMutation.isPending}
          onShowPreview={async () => {
            if (previewMutation.isPending) return;
            const preview = await previewMutation.mutateAsync(movie);
            navigation.navigate('Preview', {
              title: movie.title,
              videoUrl: preview.videoUrl,
            });
          }}
        />
      )}
    </View>
  );
}
