import { LinearGradient } from 'expo-linear-gradient';
import React, { useCallback, useEffect, useState } from 'react';
import { Image, Pressable, ScrollView, Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { useCatalog, useTrailers } from '../api/ServicesContext';
import type { Movie } from '../api/types';
import { FocusButton } from '../components/FocusButton';
import { SkeletonBlock } from '../components/Skeleton';
import { ErrorState } from '../components/StateViews';
import { formatRuntime } from './HomeScreen';
import { useMyListStore } from '../store/myListStore';
import type { RootScreenProps } from '../navigation/types';

type LoadState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; movie: Movie };

const RAIL_LABELS: Record<string, string> = {
  marvel: 'Marvel Cinematic Universe',
  bond: 'James Bond Collection',
  potter: 'Wizarding World',
};

export function DetailsScreen({ route, navigation }: RootScreenProps<'Details'>) {
  const { movieId } = route.params;
  const catalog = useCatalog();
  const trailers = useTrailers();
  // Select the derived boolean (not the `isSaved` function itself) so this
  // component re-renders when the saved state for THIS movie actually
  // flips — selecting a stable function reference wouldn't re-render.
  const saved = useMyListStore((state) => state.isSaved(movieId));
  const toggleMyList = useMyListStore((state) => state.toggle);
  const [state, setState] = useState<LoadState>({ status: 'loading' });
  const [resolvingPreview, setResolvingPreview] = useState(false);

  const load = useCallback(async () => {
    setState({ status: 'loading' });
    try {
      const movie = await catalog.fetchMovie(movieId);
      setState({ status: 'ready', movie });
    } catch (error) {
      setState({
        status: 'error',
        message:
          error instanceof Error ? error.message : 'Could not load this title.',
      });
    }
  }, [catalog, movieId]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <View style={styles.root}>
      {state.status === 'loading' && (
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

      {state.status === 'error' && <ErrorState message={state.message} onRetry={load} />}

      {state.status === 'ready' && (
        <MovieDetails
          movie={state.movie}
          saved={saved}
          onToggleSaved={() => toggleMyList(state.movie)}
          onBack={() => navigation.goBack()}
          resolvingPreview={resolvingPreview}
          onShowPreview={async () => {
            if (resolvingPreview) return;
            setResolvingPreview(true);
            try {
              // KinoCheck resolves the real trailer; falls back to the
              // bundled clip when unavailable.
              const preview = await trailers.resolvePreview(state.movie);
              navigation.navigate('Preview', {
                title: state.movie.title,
                videoUrl: preview.videoUrl,
              });
            } finally {
              setResolvingPreview(false);
            }
          }}
        />
      )}
    </View>
  );
}

function MovieDetails({
  movie,
  saved,
  onToggleSaved,
  onBack,
  onShowPreview,
  resolvingPreview,
}: {
  movie: Movie;
  saved: boolean;
  onToggleSaved: () => void;
  onBack: () => void;
  onShowPreview: () => void;
  resolvingPreview: boolean;
}) {
  return (
    <View style={styles.body}>
      <View style={styles.posterFrame}>
        <Image
          source={{ uri: movie.posterUrl }}
          style={styles.poster}
          resizeMode="cover"
          testID="details-poster"
        />
        <LinearGradient
          colors={['transparent', 'rgba(7,8,13,0.35)']}
          style={styles.posterFade}
          pointerEvents="none"
        />
      </View>

      <View style={styles.info}>
        <Text style={styles.collection}>
          {RAIL_LABELS[movie.railId] ?? 'Featured'}
        </Text>
        <Text style={styles.title}>{movie.title}</Text>
        <View style={styles.metaRow} testID="details-meta">
          <Text style={styles.metaText}>{movie.year}</Text>
          <Text style={styles.metaDot}>·</Text>
          <Text style={styles.metaText}>{formatRuntime(movie.runtimeMinutes)}</Text>
          <Text style={styles.metaDot}>·</Text>
          <View style={styles.certBadge}>
            <Text style={styles.certText}>{movie.certificate}</Text>
          </View>
        </View>

        <ScrollView style={styles.descriptionScroll} showsVerticalScrollIndicator={false}>
          <Text style={styles.description}>{movie.description}</Text>
        </ScrollView>

        <PreviewLink onPress={onShowPreview} busy={resolvingPreview} />

        <View style={styles.actions}>
          <FocusButton
            label={saved ? 'Remove from My List' : 'Add to My List'}
            icon={saved ? '✓' : '+'}
            onPress={onToggleSaved}
            hasTVPreferredFocus
            testID="toggle-my-list"
          />
          <FocusButton label="Back" variant="secondary" onPress={onBack} testID="back-button" />
        </View>
      </View>
    </View>
  );
}

/** Prominent filled call-to-action for trailer playback. */
function PreviewLink({ onPress, busy }: { onPress: () => void; busy: boolean }) {
  const [focused, setFocused] = useState(false);
  return (
    <Pressable
      focusable
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      onPress={onPress}
      accessibilityRole="button"
      testID="show-preview"
      style={styles.previewLinkWrap(focused)}
    >
      <View style={styles.previewIconBadge}>
        <Text style={styles.previewIcon}>▶</Text>
      </View>
      <Text style={styles.previewLink}>
        {busy ? 'Finding Preview…' : 'Show Movie Preview'}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create((theme, rt) => ({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
    paddingTop: rt.insets.top,
  },
  body: {
    flex: 1,
    flexDirection: 'row',
    padding: theme.spacing(8),
    gap: theme.spacing(6),
  },
  posterFrame: {
    width: 300,
    height: 450,
    borderRadius: theme.radius.lg,
    overflow: 'hidden',
    backgroundColor: theme.colors.surface,
    shadowColor: '#000',
    shadowOpacity: 0.6,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 12 },
    elevation: 16,
  },
  poster: {
    width: '100%',
    height: '100%',
  },
  posterFade: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  info: {
    flex: 1,
    paddingTop: theme.spacing(1),
  },
  collection: {
    ...theme.typography.caption,
    color: theme.colors.accent,
    textTransform: 'uppercase',
    marginBottom: theme.spacing(1),
  },
  title: {
    ...theme.typography.hero,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing(1.5),
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing(1.25),
    marginBottom: theme.spacing(2.5),
  },
  metaText: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
  },
  metaDot: {
    color: theme.colors.textTertiary,
    fontSize: 16,
  },
  certBadge: {
    borderWidth: 1,
    borderColor: theme.colors.textTertiary,
    borderRadius: theme.radius.sm,
    paddingHorizontal: theme.spacing(1),
    paddingVertical: 2,
  },
  certText: {
    fontSize: 12,
    fontWeight: '700',
    color: theme.colors.textSecondary,
    letterSpacing: 0.8,
  },
  descriptionScroll: {
    flexGrow: 0,
    maxHeight: 220,
    marginBottom: theme.spacing(3),
  },
  description: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    maxWidth: 820,
  },
  actions: {
    flexDirection: 'row',
    gap: theme.spacing(2),
  },
  previewLinkWrap: (focused: boolean) => ({
    alignSelf: 'flex-start' as const,
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: theme.spacing(1.5),
    marginBottom: theme.spacing(2.5),
    paddingVertical: theme.spacing(1.75),
    paddingLeft: theme.spacing(2),
    paddingRight: theme.spacing(4),
    borderRadius: theme.radius.pill,
    borderWidth: 2,
    borderColor: focused ? theme.colors.focusRing : 'transparent',
    backgroundColor: theme.colors.accent,
    shadowColor: theme.colors.accent,
    shadowOpacity: focused ? 0.8 : 0.45,
    shadowRadius: focused ? 20 : 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: focused ? 12 : 6,
    transform: [{ scale: focused ? 1.05 : 1 }],
  }),
  previewIconBadge: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  previewIcon: {
    fontSize: 15,
    color: theme.colors.textPrimary,
    marginLeft: 2,
  },
  previewLink: {
    ...theme.typography.button,
    fontSize: 19,
    color: theme.colors.textPrimary,
  },
  skeletonGap: {
    marginTop: theme.spacing(2.5),
  },
  skeletonGapSmall: {
    marginTop: theme.spacing(1.25),
  },
}));
