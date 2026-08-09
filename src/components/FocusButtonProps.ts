export interface FocusButtonProps {
  label: string;
  onPress: () => void;
  /** Filled accent button vs. quiet outline button. */
  variant?: 'primary' | 'secondary';
  hasTVPreferredFocus?: boolean;
  icon?: string;
  testID?: string;
}
