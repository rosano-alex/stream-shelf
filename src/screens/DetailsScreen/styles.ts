import { StyleSheet } from 'react-native';

import { theme } from '../../theme';

/** Shared by the DetailsScreen container's skeleton state and MovieDetails. */
export const styles = StyleSheet.create({
  // `paddingTop` is applied by the screen, which adds the safe-area inset.
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  body: {
    flex: 1,
    flexDirection: 'row',
    padding: theme.spacing(8),
    gap: theme.spacing(6),
  },
  /** Wraps the backdrop layer + the content so they stack. */
  stage: {
    flex: 1,
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflow: 'hidden',
  },
  /** The poster again, dimmed, as ambient background art. */
  backdropImage: {
    width: '100%',
    height: '100%',
    opacity: 0.35,
    transform: [{ scale: 1.1232 }],
  },
  /** Keeps title/description legible over the artwork. */
  backdropScrim: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  posterFrame: {
    width: 300,
    height: 450,
    borderRadius: theme.radius.lg,
    overflow: 'hidden',
    backgroundColor: theme.colors.surface,
    shadowColor: '#000',
    shadowOpacity: 0.6,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 12 },
    elevation: 16,
  },
  poster: {
    width: '100%',
    height: '100%',
  },
  posterFade: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  /**
   * Darkened panel so the copy stays readable over the backdrop art.
   * `alignSelf: flex-start` keeps it hugging its content instead of
   * stretching down the full column — it frames the copy and buttons only.
   */
  info: {
    flex: 1,
    alignSelf: 'flex-start',
    padding: theme.spacing(3),
    borderRadius: theme.radius.lg,
    backgroundColor: 'rgba(7, 8, 13, 0.3)',
  },
  collection: {
    ...theme.typography.caption,
    color: theme.colors.accent,
    textTransform: 'uppercase',
    marginBottom: theme.spacing(1),
  },
  title: {
    ...theme.typography.hero,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing(1.5),
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing(1.25),
    marginBottom: theme.spacing(2.5),
  },
  metaText: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
  },
  metaDot: {
    color: theme.colors.textTertiary,
    fontSize: 16,
  },
  certBadge: {
    borderWidth: 1,
    borderColor: theme.colors.textTertiary,
    borderRadius: theme.radius.sm,
    paddingHorizontal: theme.spacing(1),
    paddingVertical: 2,
  },
  certText: {
    fontSize: 12,
    fontWeight: '700',
    color: theme.colors.textSecondary,
    letterSpacing: 0.8,
  },
  descriptionScroll: {
    flexGrow: 0,
    maxHeight: 220,
    marginBottom: theme.spacing(3),
  },
  description: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    maxWidth: 820,
  },
  actions: {
    flexDirection: 'row',
    gap: theme.spacing(2),
  },
  previewWrap: {
    alignSelf: 'flex-start',
    marginBottom: theme.spacing(2.5),
  },
  skeletonGap: {
    marginTop: theme.spacing(2.5),
  },
  skeletonGapSmall: {
    marginTop: theme.spacing(1.25),
  },
});
