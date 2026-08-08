import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { formatLogTime, type LogEntry } from '../../logging/logger';
import { styles } from './style.LogRow';

/** Focusable so the D-pad can walk (and scroll) the list on TV. */
export function LogRow({ entry }: { entry: LogEntry }) {
  const [focused, setFocused] = useState(false);
  return (
    <Pressable
      focusable
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    >
      <View style={styles.row(focused)}>
        <Text style={styles.rowTime}>{formatLogTime(entry.timestamp)}</Text>
        <Text style={styles.rowLevel(entry.level)}>{entry.level.toUpperCase()}</Text>
        <Text style={styles.rowTag}>{entry.tag}</Text>
        <Text style={styles.rowMessage} numberOfLines={2}>
          {entry.message}
        </Text>
      </View>
    </Pressable>
  );
}
