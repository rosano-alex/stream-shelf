import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import { View } from 'react-native';

import { ServicesProvider } from './api/ServicesContext';
import { DebugPanel } from './debug/DebugPanel';
import { useDebugPanelTrigger } from './debug/useDebugPanelTrigger';
import { logger } from './logging/logger';
import { perfMonitor } from './logging/performance';
import { RootNavigator } from './navigation/RootNavigator';
import { MyListProvider } from './store/MyListContext';

export function AppRoot() {
  const [debugVisible, setDebugVisible] = useState(false);
  const [fontsLoaded] = useFonts({
    Adventure: require('../assets/fonts/Adventure.ttf'),
  });

  useEffect(() => {
    logger.info('app', 'Stream Shelf started');
    perfMonitor.start();
    return () => perfMonitor.stop();
  }, []);

  useDebugPanelTrigger(() => {
    logger.info('debug', 'Debug panel opened via remote sequence');
    setDebugVisible(true);
  });

  const closeDebugPanel = () => {
    logger.info('debug', 'Debug panel closed');
    setDebugVisible(false);
  };

  // Keep the splash visible until the brand font is ready so the logo never
  // flashes in a fallback face.
  if (!fontsLoaded) {
    return null;
  }

  return (
    <ServicesProvider>
      <MyListProvider>
        <StatusBar hidden />
        <View style={{ flex: 1 }}>
          <RootNavigator />
          <DebugPanel visible={debugVisible} onClose={closeDebugPanel} />
        </View>
      </MyListProvider>
    </ServicesProvider>
  );
}
