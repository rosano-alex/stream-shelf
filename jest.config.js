module.exports = {
  preset: 'jest-expo',
  setupFiles: ['./jest/setup.js'],
  // jest-expo's default list, extended with packages that ship untranspiled sources.
  transformIgnorePatterns: [
    '/node_modules/(?!(.pnpm|react-native|@react-native|@react-native-community|expo|@expo|@expo-google-fonts|react-navigation|@react-navigation|@sentry/react-native|native-base|standard-navigation|react-native-edge-to-edge))',
    '/node_modules/react-native-reanimated/plugin/',
    '/node_modules/@react-native/babel-preset/',
  ],
  testMatch: ['**/__tests__/**/*.test.[jt]s?(x)'],
};
