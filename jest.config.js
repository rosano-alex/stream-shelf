module.exports = {
  preset: 'jest-expo',
  setupFiles: [
    'react-native-unistyles/mocks',
    './src/unistyles.ts',
    './jest/setup.js',
  ],
  // jest-expo's default list, extended with the Unistyles/Nitro packages that
  // also ship untranspiled sources.
  transformIgnorePatterns: [
    '/node_modules/(?!(.pnpm|react-native|@react-native|@react-native-community|expo|@expo|@expo-google-fonts|react-navigation|@react-navigation|@sentry/react-native|native-base|standard-navigation|react-native-unistyles|react-native-nitro-modules|react-native-edge-to-edge))',
    '/node_modules/react-native-reanimated/plugin/',
    '/node_modules/@react-native/babel-preset/',
  ],
  testMatch: ['**/__tests__/**/*.test.[jt]s?(x)'],
};
