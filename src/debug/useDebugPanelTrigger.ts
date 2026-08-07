import { useEffect, useRef } from 'react';
import * as ReactNative from 'react-native';

import { createSequenceDetector } from './sequenceDetector';

// react-native-tvos exports useTVEventHandler; react-native-web does not,
// so fall back to a no-op hook there (the web keyboard fallback below
// covers browser development).
const useTVEvents: (handler: (event: { eventType: string }) => void) => void =
  (ReactNative as any).useTVEventHandler ?? (() => undefined);

/**
 * Fires `onTrigger` when the remote-control unlock sequence
 * (stop · stop · play · play) is entered. On web dev builds the keyboard
 * keys S and P stand in for the media buttons, and Shift+Cmd+D (Shift+Ctrl+D
 * on non-Mac) opens the panel outright.
 */
export function useDebugPanelTrigger(onTrigger: () => void) {
  const detectorRef = useRef(createSequenceDetector());
  const onTriggerRef = useRef(onTrigger);
  onTriggerRef.current = onTrigger;

  useTVEvents((event) => {
    if (event?.eventType && detectorRef.current.handle(event.eventType)) {
      onTriggerRef.current();
    }
  });

  useEffect(() => {
    const doc = (globalThis as any).document;
    if (ReactNative.Platform.OS !== 'web' || !doc?.addEventListener) return;

    const keyMap: Record<string, string> = {
      s: 'stop',
      S: 'stop',
      MediaStop: 'stop',
      p: 'play',
      P: 'play',
      MediaPlay: 'play',
      MediaPlayPause: 'playPause',
    };
    const onKeyDown = (event: any) => {
      // Web-only shortcut: Shift+Cmd+D (Shift+Ctrl+D off Mac) opens the panel
      // directly, without walking the remote sequence.
      if (event?.shiftKey && (event.metaKey || event.ctrlKey) && event.key?.toLowerCase() === 'd') {
        event.preventDefault?.();
        detectorRef.current.reset();
        onTriggerRef.current();
        return;
      }

      const mapped = keyMap[event?.key];
      if (mapped && detectorRef.current.handle(mapped)) {
        onTriggerRef.current();
      }
    };

    doc.addEventListener('keydown', onKeyDown);
    return () => doc.removeEventListener('keydown', onKeyDown);
  }, []);
}
