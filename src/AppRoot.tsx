import { QueryClientProvider } from '@tanstack/react-query';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { queryClient } from './api/queryClient';
import { ServicesProvider } from './api/ServicesContext';
import { DebugPanel } from './debug/DebugPanel';
import { useDebugPanelTrigger } from './debug/useDebugPanelTrigger';
import { logger } from './logging/logger';
import { perfMonitor } from './logging/performance';
import { RootNavigator } from './navigation/RootNavigator';
import { useDebugStore } from './store/debugStore';
import { useMyListStore } from './store/myListStore';

export function AppRoot() {
  const openDebugPanel = useDebugStore((state) => state.open);
  const [fontsLoaded] = useFonts({
    Adventure: require('../assets/fonts/Adventure.ttf'),
  });

  useEffect(() => {
    logger.info('app', 'Stream Shelf started');
    perfMonitor.start();
    // My List hydration is deferred (not automatic on import) so startup
    // controls exactly when the AsyncStorage read happens.
    useMyListStore.persist.rehydrate();
    return () => perfMonitor.stop();
  }, []);

  useDebugPanelTrigger(openDebugPanel);

  // Keep the splash visible until the brand font is ready so the logo never
  // flashes in a fallback face.
  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <ServicesProvider>
          <StatusBar hidden />
          <View style={{ flex: 1 }}>
            <RootNavigator />
            <DebugPanel />
          </View>
        </ServicesProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}
