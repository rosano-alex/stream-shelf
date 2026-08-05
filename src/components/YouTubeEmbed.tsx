/**
 * Native platforms: TV OSes have no web view (tvOS ships none at all), so
 * YouTube-hosted TMDB trailers cannot be embedded — the preview falls back
 * to the bundled MP4 clip instead. The `.web.tsx` sibling provides the real
 * embed for browsers.
 */
export const YOUTUBE_EMBED_SUPPORTED = false;

export function YouTubeEmbed(_props: { videoKey: string }): null {
  return null;
}
