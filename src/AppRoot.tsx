import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import { View } from 'react-native';

import { ServicesProvider } from './api/ServicesContext';
import { DebugPanel } from './debug/DebugPanel';
import { logger } from './logging/logger';
import { perfMonitor } from './logging/performance';
import { RootNavigator } from './navigation/RootNavigator';
import { MyListProvider } from './store/MyListContext';

export function AppRoot() {
  const [debugVisible, setDebugVisible] = useState(false);

  useEffect(() => {
    logger.info('app', 'Stream Shelf started');
    perfMonitor.start();
    return () => perfMonitor.stop();
  }, []);

  const closeDebugPanel = () => {
    logger.info('debug', 'Debug panel closed');
    setDebugVisible(false);
  };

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
