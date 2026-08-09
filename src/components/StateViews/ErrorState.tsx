import React from 'react';
import { Text, View } from 'react-native';

import { FocusButton } from '../FocusButton';
import { styles } from './styles';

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
