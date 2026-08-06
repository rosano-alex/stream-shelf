/* eslint-env jest */

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

// Screens read safe-area insets; tests render them without a SafeAreaProvider,
// so use the library's own mock (reports zero insets).
jest.mock('react-native-safe-area-context', () =>
  require('react-native-safe-area-context/jest/mock').default,
);

// Keep test output clean: the app-wide logger stays silent under jest.
require('../src/logging/logger').logger.configure({ mirrorToConsole: false });

// Render gradients as plain views in tests.
jest.mock('expo-linear-gradient', () => {
  const { View } = require('react-native');
  return { LinearGradient: View };
});

// Native video player becomes a prop-forwarding view so tests can inspect
// the source and drive onLoad/onError/onEnd by hand.
jest.mock('react-native-video', () => {
  const React = require('react');
  const { View } = require('react-native');
  const MockVideo = (props) => React.createElement(View, props);
  return { __esModule: true, default: MockVideo };
});
