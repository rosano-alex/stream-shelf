import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Video from 'react-native-video';

import { FocusButton } from '../components/FocusButton';
import { ErrorState } from '../components/StateViews';
import { logger } from '../logging/logger';
import { theme } from '../theme';
import type { RootScreenProps } from '../navigation/types';
import { styles } from './style.PreviewScreen';

/**
 * Fullscreen trailer playback. The hardware back/Menu button pops the stack
 * natively; the on-screen Back button covers pointer platforms and gives the
 * remote an explicit, focusable exit as well.
 */
export function PreviewScreen({ route, navigation }: RootScreenProps<'Preview'>) {
  const insets = useSafeAreaInsets();
  const { title, videoUrl } = route.params;
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [attempt, setAttempt] = useState(0);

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
        <View style={[styles.errorBack, { bottom: insets.bottom + theme.spacing(4) }]}>
          <FocusButton label="Back" variant="secondary" onPress={goBack} testID="preview-back" />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.root}>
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

      <View style={[styles.topBar, { top: insets.top + theme.spacing(2) }]} pointerEvents="box-none">
        <Text style={styles.title} numberOfLines={1}>
          {title} — Preview
        </Text>
        <FocusButton label="‹ Back" variant="secondary" onPress={goBack} testID="preview-back" />
      </View>

      {loading && (
        <View style={styles.loadingOverlay} pointerEvents="none" testID="preview-loading">
          <ActivityIndicator size="large" color="#F4F5F7" />
          <Text style={styles.loadingText}>Loading preview…</Text>
        </View>
      )}
    </View>
  );
}
