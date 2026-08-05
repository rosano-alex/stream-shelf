import { LinearGradient } from 'expo-linear-gradient';
import React, { useCallback, useEffect, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { useCatalog } from '../api/ServicesContext';
import type { Movie, Rail as RailModel } from '../api/types';
import { FocusButton } from '../components/FocusButton';
import { Rail } from '../components/Rail';
import { SkeletonBlock, SkeletonRail } from '../components/Skeleton';
import { ErrorState } from '../components/StateViews';
import { useMyList } from '../store/MyListContext';
import type { RootScreenProps } from '../navigation/types';

type LoadState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; rails: RailModel[] };

export function HomeScreen({ navigation }: RootScreenProps<'Home'>) {
  const catalog = useCatalog();
  const { items } = useMyList();
  const [state, setState] = useState<LoadState>({ status: 'loading' });
  const [heroMovie, setHeroMovie] = useState<Movie | null>(null);

  const load = useCallback(async () => {
    setState({ status: 'loading' });
    try {
      const rails = await catalog.fetchRails();
      setState({ status: 'ready', rails });
      setHeroMovie((current) => current ?? rails[0]?.movies[0] ?? null);
    } catch (error) {
      setState({
        status: 'error',
        message:
          error instanceof Error ? error.message : 'Could not reach the catalog service.',
      });
    }
  }, [catalog]);

  useEffect(() => {
    load();
  }, [load]);

  const openDetails = useCallback(
    (movie: Movie) => navigation.navigate('Details', { movieId: movie.id }),
    [navigation],
  );

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <Text style={styles.brand}>
          <Text style={styles.brandPink}>S</Text>TREAM
          <Text style={styles.brandPink}>·S</Text>
          <Text style={styles.brandAccent}>HELF</Text>
        </Text>
        <FocusButton
          label={items.length > 0 ? `My List (${items.length})` : 'My List'}
          variant="secondary"
          icon="♥"
          onPress={() => navigation.navigate('MyList')}
          testID="open-my-list"
        />
      </View>

      {state.status === 'loading' && (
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

      {state.status === 'error' && <ErrorState message={state.message} onRetry={load} />}

      {state.status === 'ready' && (
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.hero} testID="home-hero">
            {heroMovie && (
              <>
                <Text style={styles.heroTitle} numberOfLines={1}>
                  {heroMovie.title}
                </Text>
                <Text style={styles.heroMeta}>
                  {heroMovie.year}  ·  {formatRuntime(heroMovie.runtimeMinutes)}  ·  {heroMovie.certificate}
                </Text>
                <Text style={styles.heroDescription} numberOfLines={3}>
                  {heroMovie.description}
                </Text>
              </>
            )}
            <LinearGradient
              colors={['transparent', 'rgba(7,8,13,0.9)']}
              style={styles.heroFade}
              pointerEvents="none"
            />
          </View>

          {state.rails.map((rail, index) => (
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

export function formatRuntime(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return hours > 0 ? `${hours}h ${rest}m` : `${rest}m`;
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
    marginBottom: theme.spacing(2),
  },
  brand: {
    // Custom display face ships a single weight; setting fontWeight would
    // knock Android back to the system font.
    fontFamily: 'Adventure',
    fontSize: 54,
    letterSpacing: 4,
    color: theme.colors.brandGreen,
  },
  brandAccent: {
    color: theme.colors.brandGreen,
  },
  brandPink: {
    color: theme.colors.brandPink,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: theme.spacing(8),
  },
  hero: {
    minHeight: 190,
    justifyContent: 'flex-end',
    paddingHorizontal: theme.spacing(6),
    paddingVertical: theme.spacing(3),
    marginBottom: theme.spacing(1),
  },
  heroFade: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: -1,
  },
  heroTitle: {
    ...theme.typography.hero,
    color: theme.colors.textPrimary,
  },
  heroMeta: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing(1),
    textTransform: 'uppercase',
  },
  heroDescription: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing(1.5),
    maxWidth: 760,
  },
  skeletonWrap: {
    flex: 1,
  },
  heroSkeleton: {
    paddingHorizontal: theme.spacing(6),
    paddingVertical: theme.spacing(3),
    marginBottom: theme.spacing(2),
  },
  skeletonGap: {
    marginTop: theme.spacing(2),
  },
  skeletonGapSmall: {
    marginTop: theme.spacing(1),
  },
}));
