import React from 'react';

// react-native-web lets us drop down to a real DOM element for the iframe.
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { unstable_createElement } = require('react-native-web');

export const YOUTUBE_EMBED_SUPPORTED = true;

/** Fullscreen YouTube embed used for TMDB trailers on web. */
export function YouTubeEmbed({ videoKey }: { videoKey: string }) {
  return unstable_createElement('iframe', {
    src: `https://www.youtube.com/embed/${encodeURIComponent(videoKey)}?autoplay=1`,
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      borderWidth: 0,
      backgroundColor: '#000',
    },
    allow: 'autoplay; encrypted-media; fullscreen',
    allowFullScreen: true,
    title: 'Movie preview',
  });
}
