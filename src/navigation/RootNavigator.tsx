import {
  DarkTheme,
  NavigationContainer,
  createNavigationContainerRef,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';

import { logger } from '../logging/logger';
import { DetailsScreen } from '../screens/DetailsScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { MyListScreen } from '../screens/MyListScreen';
import { PreviewScreen } from '../screens/PreviewScreen';
import { darkTheme } from '../unistyles';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const navigationRef = createNavigationContainerRef<RootStackParamList>();

function logCurrentScreen() {
  const route = navigationRef.getCurrentRoute();
  if (route) {
    const params = route.params ? ` ${JSON.stringify(route.params)}` : '';
    logger.info('navigation', `Screen: ${route.name}${params}`);
  }
}

const navigationTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: darkTheme.colors.background,
    card: darkTheme.colors.background,
    primary: darkTheme.colors.accent,
    text: darkTheme.colors.textPrimary,
  },
};

/**
 * Native stack keeps the platform back gesture/Menu button behavior on both
 * tvOS and Android TV; headers are hidden because each screen draws its own
 * TV-scale chrome.
 */
export function RootNavigator() {
  return (
    <NavigationContainer
      ref={navigationRef}
      theme={navigationTheme}
      // Keep the app title on the browser tab instead of the route name.
      documentTitle={{ formatter: () => 'Stream Shelf!' }}
      onReady={logCurrentScreen}
      onStateChange={logCurrentScreen}
    >
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: darkTheme.colors.background },
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Details" component={DetailsScreen} />
        <Stack.Screen name="MyList" component={MyListScreen} />
        <Stack.Screen name="Preview" component={PreviewScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
