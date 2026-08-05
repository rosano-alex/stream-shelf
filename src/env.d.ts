// Expo inlines EXPO_PUBLIC_* variables at bundle time; this keeps TypeScript
// happy without pulling in full Node types.
declare const process: {
  env: {
    EXPO_PUBLIC_TMDB_ACCESS_TOKEN?: string;
  };
};
