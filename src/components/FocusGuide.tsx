import React from 'react';
import * as ReactNative from 'react-native';
import { View, type StyleProp, type ViewStyle } from 'react-native';

// react-native-tvos ships TVFocusGuideView; react-native-web does not, so on
// web this degrades to a plain View (browsers navigate by Tab, not geometry).
const TVFocusGuideView: React.ComponentType<any> =
  (ReactNative as any).TVFocusGuideView ?? View;

const isTV = (ReactNative as any).TVFocusGuideView != null;

/**
 * Makes a region reachable by the TV focus engine even when nothing inside it
 * lines up with the currently focused view.
 *
 * tvOS moves focus *geometrically*: pressing up from a control on the left
 * only finds views that overlap it horizontally. A header whose only control
 * sits far right is therefore unreachable from a grid item on the left. Adding
 * a focus guide across the region redirects focus to its focusable child
 * (`autoFocus`), so the control can always be reached.
 */
export function FocusGuide({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <TVFocusGuideView style={style} {...(isTV ? { autoFocus: true } : {})}>
      {children}
    </TVFocusGuideView>
  );
}
