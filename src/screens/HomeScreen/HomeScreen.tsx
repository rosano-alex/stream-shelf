import React, { useCallback, useEffect, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useRailsQuery } from '../../api/queries';
import type { Movie } from '../../api/types';
import { FocusButton } from '../../components/FocusButton';
import { Rail } from '../../components/Rail';
import { SkeletonBlock, SkeletonRail } from '../../components/Skeleton';
import { ErrorState } from '../../components/StateViews';
import type { RootScreenProps } from '../../navigation/types';
import { useMyListStore } from '../../store/myListStore';
import { theme } from '../../theme';
import { HeroBanner } from './HeroBanner';
import { styles } from './style.HomeScreen';

export function HomeScreen({ navigation }: RootScreenProps<'Home'>) {
  const insets = useSafeAreaInsets();
  const { status, data: rails, error, refetch } = useRailsQuery();
  const myListCount = useMyListStore((state) => state.items.length);
  const [heroMovie, setHeroMovie] = useState<Movie | null>(null);

  useEffect(() => {
    if (rails) {
      setHeroMovie((current) => current ?? rails[0]?.movies[0] ?? null);
    }
  }, [rails]);

  const openDetails = useCallback(
    (movie: Movie) => navigation.navigate('Details', { movieId: movie.id }),
    [navigation],
  );

  return (
    <View style={[styles.root, { paddingTop: insets.top + theme.spacing(3) }]}>
      <View style={styles.header}>
        <Text style={styles.brand}>
          Stream <Text style={styles.brandAccent}>Shelf</Text>!
        </Text>
        <FocusButton
          label={myListCount > 0 ? `My List (${myListCount})` : 'My List'}
          variant="secondary"
          icon="♥"
          onPress={() => navigation.navigate('MyList')}
          testID="open-my-list"
        />
      </View>

      {status === 'pending' && (
        <View style={styles.skeletonWrap} testID="home-skeleton">
          <View style={styles.heroSkeleton}>
            <SkeletonBlock width={420} height={44} radius={8} />
            <SkeletonBlock width={280} height={18} radius={6} style={styles.skeletonGap} />
            <SkeletonBlock width={640} height={16} radius={6} style={styles.skeletonGap} />
            <SkeletonBlock width={560} height={16} radius={6} style={styles.skeletonGapSmall} />
          </View>
          <SkeletonRail />
          <SkeletonRail />
          <SkeletonRail />
        </View>
      )}

      {status === 'error' && (
        <ErrorState
          message={error instanceof Error ? error.message : 'Could not reach the catalog service.'}
          onRetry={() => refetch()}
        />
      )}

      {status === 'success' && (
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <HeroBanner movie={heroMovie} />

          {rails.map((rail, index) => (
            <Rail
              key={rail.id}
              rail={rail}
              onSelectMovie={openDetails}
              onFocusMovie={setHeroMovie}
              hasTVPreferredFocus={index === 0}
            />
          ))}
        </ScrollView>
      )}
    </View>
  );
}
