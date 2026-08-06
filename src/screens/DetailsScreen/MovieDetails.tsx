import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Image, ScrollView, Text, View } from 'react-native';

import { FocusButton } from '../../components/FocusButton';
import type { Movie } from '../../api/types';
import { formatRuntime } from '../../utils/formatRuntime';
import { RAIL_LABELS } from './railLabels';
import { styles } from './styles';

export function MovieDetails({
  movie,
  saved,
  onToggleSaved,
  onBack,
  onShowPreview,
}: {
  movie: Movie;
  saved: boolean;
  onToggleSaved: () => void;
  onBack: () => void;
  onShowPreview: () => void;
}) {
  return (
    <View style={styles.stage}>
      <View style={styles.backdrop} pointerEvents="none">
        <Image
          source={{ uri: movie.posterUrl }}
          style={styles.backdropImage}
          resizeMode="cover"
          blurRadius={18}
          testID="details-backdrop"
        />
        <LinearGradient
          colors={['rgba(7,8,13,0.55)', 'rgba(7,8,13,0.92)']}
          style={styles.backdropScrim}
        />
      </View>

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

          <View style={styles.previewWrap}>
            <FocusButton
              label="Show Movie Preview"
              icon="▶"
              onPress={onShowPreview}
              testID="show-preview"
            />
          </View>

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
    </View>
  );
}
