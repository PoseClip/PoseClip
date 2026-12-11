import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';

/**
 * True while this route is the focused one, so a camera session sleeps under
 * other screens. Lives apart from useCamera so the camera hook stays free of
 * the router (and loads under Jest).
 */
export function useScreenFocused() {
  const [focused, setFocused] = useState(true);
  useFocusEffect(
    useCallback(() => {
      setFocused(true);
      return () => setFocused(false);
    }, []),
  );
  return focused;
}
