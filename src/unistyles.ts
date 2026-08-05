import { StyleSheet } from 'react-native-unistyles';

/**
 * Single cinematic dark theme — TV apps live in the living room, so we design
 * for a dim environment first. Tokens only; component styles live next to
 * their components via Unistyles' StyleSheet.create.
 */
export const darkTheme = {
  colors: {
    background: '#07080D',
    surface: '#12141D',
    surfaceRaised: '#1B1E2B',
    overlay: 'rgba(7, 8, 13, 0.72)',
    textPrimary: '#F4F5F7',
    textSecondary: '#9BA1B0',
    textTertiary: '#5E6472',
    accent: '#E50914',
    accentSoft: 'rgba(229, 9, 20, 0.16)',
    brandGreen: '#39FF14',
    brandPink: '#FF69B4',
    focusRing: '#F4F5F7',
    skeletonBase: '#181B26',
    skeletonHighlight: '#232736',
    success: '#3DDC84',
    danger: '#FF5C5C',
  },
  spacing: (multiplier: number) => multiplier * 8,
  radius: {
    sm: 6,
    md: 10,
    lg: 16,
    pill: 999,
  },
  typography: {
    hero: { fontSize: 46, fontWeight: '800' as const, letterSpacing: 0.4 },
    title: { fontSize: 28, fontWeight: '700' as const },
    railTitle: { fontSize: 22, fontWeight: '700' as const, letterSpacing: 0.3 },
    body: { fontSize: 17, fontWeight: '400' as const, lineHeight: 26 },
    caption: { fontSize: 14, fontWeight: '600' as const, letterSpacing: 1.1 },
    button: { fontSize: 18, fontWeight: '700' as const, letterSpacing: 0.6 },
  },
  card: {
    posterWidth: 168,
    posterHeight: 252,
    focusScale: 1.12,
  },
} as const;

const breakpoints = {
  xs: 0,
  // 1080p-class TV output and up.
  tv: 1600,
  // 4K-class TV output.
  uhd: 3000,
} as const;

type AppThemes = { dark: typeof darkTheme };
type AppBreakpoints = typeof breakpoints;

declare module 'react-native-unistyles' {
  export interface UnistylesThemes extends AppThemes {}
  export interface UnistylesBreakpoints extends AppBreakpoints {}
}

StyleSheet.configure({
  themes: { dark: darkTheme },
  breakpoints,
  settings: { initialTheme: 'dark' },
});
