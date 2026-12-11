import { useCallback, useEffect, useState } from 'react';

export type ListStatus = 'loading' | 'ready' | 'empty' | 'error';

/**
 * Loading → ready/empty for a sample list (there is no network yet), with a
 * retry for the error state. `preview` forces a state so every screen state
 * can be opened from a route param, e.g. `/Followers?state=empty`.
 */
export function useListLoad(count: number, preview?: string | string[], delay = 420): { status: ListStatus; retry: () => void } {
  const raw = Array.isArray(preview) ? preview[0] : preview;
  const forced: ListStatus | null = raw === 'loading' || raw === 'empty' || raw === 'error' ? raw : null;
  // A forced state skips the timer until the user taps Try again.
  const [loaded, setLoaded] = useState(forced !== null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (loaded) return;
    const t = setTimeout(() => setLoaded(true), delay);
    return () => clearTimeout(t);
  }, [attempt, delay, loaded]);

  const retry = useCallback(() => {
    setLoaded(false);
    setAttempt((a) => a + 1);
  }, []);

  const status: ListStatus = !loaded ? 'loading' : forced && attempt === 0 ? forced : count > 0 ? 'ready' : 'empty';
  return { status, retry };
}
