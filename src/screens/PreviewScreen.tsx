import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import Video from 'react-native-video';

import { FocusButton } from '../components/FocusButton';
import { ErrorState } from '../components/StateViews';
import { YOUTUBE_EMBED_SUPPORTED, YouTubeEmbed } from '../components/YouTubeEmbed';
import { logger } from '../logging/logger';
import type { RootScreenProps } from '../navigation/types';

/**
 * Fullscreen trailer playback. The hardware back/Menu button pops the stack
 * natively; the on-screen Back button covers pointer platforms and gives the
 * remote an explicit, focusable exit as well.
 */
export function PreviewScreen({ route, navigation }: RootScreenProps<'Preview'>) {
  const { title, videoUrl, youtubeKey } = route.params;
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [attempt, setAttempt] = useState(0);
  // KinoCheck trailers are YouTube-hosted; embed where the platform allows,
  // otherwise play the bundled clip through react-native-video.
  const useYouTube = Boolean(youtubeKey) && YOUTUBE_EMBED_SUPPORTED;

  useEffect(() => {
    logger.info('player', `Preview started: "${title}"`);
    return () => {
      logger.info('player', `Preview closed: "${title}"`);
    };
  }, [title]);

  const goBack = useCallback(() => navigation.goBack(), [navigation]);

  const retry = useCallback(() => {
    setError(false);
    setLoading(true);
    setAttempt((n) => n + 1);
  }, []);

  if (error) {
    return (
      <View style={styles.root}>
        <ErrorState
          title="Playback failed"
          message={`The preview for “${title}” could not be played.`}
          onRetry={retry}
        />
        <View style={styles.errorBack}>
          <FocusButton label="Back" variant="secondary" onPress={goBack} testID="preview-back" />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      {useYouTube ? (
        <YouTubeEmbed videoKey={youtubeKey!} />
      ) : (
        <Video
          key={attempt}
          source={{ uri: videoUrl }}
          style={styles.video}
          controls
          resizeMode="contain"
          onLoad={() => setLoading(false)}
          onError={(event) => {
            logger.error('player', `Preview failed for "${title}"`, event);
            setError(true);
          }}
          onEnd={goBack}
          testID="video-player"
        />
      )}

      <View style={styles.topBar} pointerEvents="box-none">
        <Text style={styles.title} numberOfLines={1}>
          {title} — Preview
        </Text>
        <FocusButton label="‹ Back" variant="secondary" onPress={goBack} testID="preview-back" />
      </View>

      {loading && !useYouTube && (
        <View style={styles.loadingOverlay} pointerEvents="none" testID="preview-loading">
          <ActivityIndicator size="large" color="#F4F5F7" />
          <Text style={styles.loadingText}>Loading preview…</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create((theme, rt) => ({
  root: {
    flex: 1,
    backgroundColor: '#000',
  },
  video: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  topBar: {
    position: 'absolute',
    top: rt.insets.top + theme.spacing(2),
    left: theme.spacing(4),
    right: theme.spacing(4),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing(3),
  },
  title: {
    ...theme.typography.title,
    fontSize: 22,
    color: theme.colors.textPrimary,
    flexShrink: 1,
    textShadowColor: 'rgba(0,0,0,0.8)',
    textShadowRadius: 8,
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing(2),
  },
  loadingText: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
  },
  errorBack: {
    position: 'absolute',
    bottom: rt.insets.bottom + theme.spacing(4),
    alignSelf: 'center',
  },
}));
