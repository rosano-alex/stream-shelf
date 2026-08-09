import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { styles } from './style.TabButton';

export function TabButton({
  label,
  active,
  onPress,
  hasTVPreferredFocus,
  testID,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
  hasTVPreferredFocus?: boolean;
  testID?: string;
}) {
  const [focused, setFocused] = useState(false);
  return (
    <Pressable
      focusable
      hasTVPreferredFocus={hasTVPreferredFocus}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      onPress={onPress}
      accessibilityRole="tab"
      testID={testID}
    >
      <View style={styles.tab(active, focused)}>
        <Text style={styles.tabLabel(active)}>{label}</Text>
      </View>
    </Pressable>
  );
}
