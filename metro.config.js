// Learn more https://docs.expo.io/guides/customizing-metro
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// When enabled, the optional code below will allow Metro to resolve
// and bundle source files with TV-specific extensions
// (e.g., *.ios.tv.tsx, *.android.tv.tsx, *.tv.tsx)
//
// Metro will still resolve source files with standard extensions
// as usual if TV-specific files are not found for a module.
//
/*
if (process.env?.EXPO_TV === '1') {
  const originalSourceExts = config.resolver.sourceExts;
  const tvSourceExts = [
    ...originalSourceExts.map((e) => `tv.${e}`),
    ...originalSourceExts,
  ];
  config.resolver.sourceExts = tvSourceExts;
}
 */

// zustand ships an ESM build whose middleware (devtools) uses `import.meta.env`.
// Metro emits that verbatim into the web bundle, which the browser loads as a
// classic script — producing "SyntaxError: Cannot use 'import.meta' outside a
// module" and a blank page.
//
// zustand's package exports map has a `react-native` condition pointing at the
// CJS build (so native is fine) but web resolves the `import` condition to
// `esm/*.mjs`. The CJS build is free of `import.meta`, so on web we point
// zustand's entries straight at those files.
const path = require('path');

const zustandDir = path.dirname(
  require.resolve('zustand/package.json', { paths: [__dirname] }),
);

const defaultResolveRequest = config.resolver.resolveRequest;

config.resolver.resolveRequest = (context, moduleName, platform) => {
  const resolve = defaultResolveRequest ?? context.resolveRequest;

  if (platform === 'web') {
    const match = /^zustand(?:\/(.+))?$/.exec(moduleName);
    if (match) {
      const subpath = match[1] ? `${match[1]}.js` : 'index.js';
      return { type: 'sourceFile', filePath: path.join(zustandDir, subpath) };
    }
  }

  return resolve(context, moduleName, platform);
};

module.exports = config;
