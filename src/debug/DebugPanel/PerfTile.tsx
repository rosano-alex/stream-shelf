import React from 'react';
import { Text, View } from 'react-native';

import { styles } from './style.PerfTile';

export function PerfTile({ label, value, alert }: { label: string; value: string; alert?: boolean }) {
  return (
    <View style={styles.perfTile}>
      <Text style={styles.perfValue(alert === true)}>{value}</Text>
      <Text style={styles.perfLabel}>{label}</Text>
    </View>
  );
}
