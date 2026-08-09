import React from 'react';
import { Text, View } from 'react-native';

import { FocusButton } from '../FocusButton';
import { styles } from './styles';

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
