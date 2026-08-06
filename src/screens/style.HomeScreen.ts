import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create((theme, rt) => ({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
    paddingTop: rt.insets.top + theme.spacing(3),
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing(6),
    marginBottom: theme.spacing(2),
  },
  brand: {
    // Custom display face ships a single weight; setting fontWeight would
    // knock Android back to the system font.
    fontFamily: 'Adventure',
    fontSize: 68,
    letterSpacing: 4,
    color: theme.colors.textPrimary,
  },
  brandAccent: {
    color: theme.colors.accent,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: theme.spacing(8),
  },
  hero: {
    minHeight: 190,
    justifyContent: 'flex-end',
    paddingHorizontal: theme.spacing(6),
    paddingVertical: theme.spacing(3),
    marginBottom: theme.spacing(1),
  },
  heroFade: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: -1,
  },
  heroTitle: {
    ...theme.typography.hero,
    color: theme.colors.textPrimary,
  },
  heroMeta: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing(1),
    textTransform: 'uppercase',
  },
  heroDescription: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing(1.5),
    maxWidth: 760,
  },
  skeletonWrap: {
    flex: 1,
  },
  heroSkeleton: {
    paddingHorizontal: theme.spacing(6),
    paddingVertical: theme.spacing(3),
    marginBottom: theme.spacing(2),
  },
  skeletonGap: {
    marginTop: theme.spacing(2),
  },
  skeletonGapSmall: {
    marginTop: theme.spacing(1),
  },
}));
