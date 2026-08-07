import React, { useEffect, useRef } from 'react';
import * as ReactNative from 'react-native';
import { Platform, View, type StyleProp, type ViewStyle } from 'react-native';

// react-native-tvos ships TVFocusGuideView (which can trap the focus engine);
// react-native-web does not, so there we fall back to a plain View and trap
// Tab ourselves below.
const TVFocusGuideView: React.ComponentType<any> =
  (ReactNative as any).TVFocusGuideView ?? View;

const isTV = (ReactNative as any).TVFocusGuideView != null;

const WEB_FOCUSABLE = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

/**
 * Keeps focus inside the debug panel while it is open, so the remote (or Tab
 * key) can cycle the panel's own controls instead of wandering onto the rails
 * behind the overlay.
 *
 * On tvOS/Android TV this delegates to TVFocusGuideView's focus trapping; on
 * web it cycles Tab/Shift+Tab within the container.
 */
export function FocusTrap({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  const containerRef = useRef<any>(null);

  useEffect(() => {
    if (Platform.OS !== 'web') return;

    const node = containerRef.current;
    const doc = (globalThis as any).document;
    if (!node?.querySelectorAll || !doc?.addEventListener) return;

    const focusable = (): any[] =>
      Array.from(node.querySelectorAll(WEB_FOCUSABLE)).filter(
        (el: any) => el.offsetParent !== null || el === doc.activeElement,
      );

    const ARROW_STEP: Record<string, number> = {
      ArrowRight: 1,
      ArrowDown: 1,
      ArrowLeft: -1,
      ArrowUp: -1,
    };

    const onKeyDown = (event: any) => {
      const isTab = event.key === 'Tab';
      const step = ARROW_STEP[event.key];
      if (!isTab && step === undefined) return;

      const items = focusable();
      if (items.length === 0) return;

      const active = doc.activeElement;
      const inside = node.contains(active);
      const index = items.indexOf(active);

      if (step !== undefined) {
        // Arrow keys cycle the panel's controls, mirroring D-pad navigation.
        event.preventDefault();
        const next = index === -1 ? 0 : (index + step + items.length) % items.length;
        items[next].focus?.();
        return;
      }

      const first = items[0];
      const last = items[items.length - 1];

      if (event.shiftKey && (active === first || !inside)) {
        event.preventDefault();
        last.focus?.();
      } else if (!event.shiftKey && (active === last || !inside)) {
        event.preventDefault();
        first.focus?.();
      }
    };

    doc.addEventListener('keydown', onKeyDown, true);
    // Pull focus in on open so the first Tab lands inside the panel.
    focusable()[0]?.focus?.();

    return () => doc.removeEventListener('keydown', onKeyDown, true);
  }, []);

  const trapProps = isTV
    ? { autoFocus: true, trapFocusUp: true, trapFocusDown: true, trapFocusLeft: true, trapFocusRight: true }
    : {};

  return (
    <TVFocusGuideView ref={containerRef} style={style} {...trapProps}>
      {children}
    </TVFocusGuideView>
  );
}
