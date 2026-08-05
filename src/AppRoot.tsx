import { StatusBar } from 'expo-status-bar';
import React from 'react';

import { ServicesProvider } from './api/ServicesContext';
import { RootNavigator } from './navigation/RootNavigator';
import { MyListProvider } from './store/MyListContext';

export function AppRoot() {
  return (
    <ServicesProvider>
      <MyListProvider>
        <StatusBar hidden />
        <RootNavigator />
      </MyListProvider>
    </ServicesProvider>
  );
}
