import React from 'react';
import { Text, View } from 'react-native';

import { FocusButton } from './FocusButton';
import { styles } from './style.StateViews';

/** Full-bleed error experience with a focusable retry action. */
export function ErrorState({
  title = 'Something went wrong',
  message,
  onRetry,
}: {
  title?: string;
  message: string;
  onRetry: () => void;
}) {
  return (
    <View style={styles.container} testID="error-state">
      <Text style={styles.glyph}>⚠️</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      <View style={styles.action}>
        <FocusButton label="Try Again" onPress={onRetry} hasTVPreferredFocus testID="retry-button" />
      </View>
    </View>
  );
}

/** Friendly empty experience with an optional call to action. */
export function EmptyState({
  title,
  message,
  actionLabel,
  onAction,
}: {
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <View style={styles.container} testID="empty-state">
      <Text style={styles.glyph}>🎬</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      {actionLabel && onAction ? (
        <View style={styles.action}>
          <FocusButton
            label={actionLabel}
            onPress={onAction}
            hasTVPreferredFocus
            testID="empty-action-button"
          />
        </View>
      ) : null}
    </View>
  );
}
