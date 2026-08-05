module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      [
        'react-native-unistyles/plugin',
        {
          // Folder (relative to project root) whose components the Unistyles
          // Babel plugin should process.
          root: 'src',
        },
      ],
    ],
  };
};
