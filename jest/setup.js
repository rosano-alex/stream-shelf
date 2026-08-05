/* eslint-env jest */

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

// Keep test output clean: the app-wide logger stays silent under jest.
require('../src/logging/logger').logger.configure({ mirrorToConsole: false });

// Render gradients as plain views in tests.
jest.mock('expo-linear-gradient', () => {
  const { View } = require('react-native');
  return { LinearGradient: View };
});
