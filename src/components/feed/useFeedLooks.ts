import { useCallback, useEffect, useState } from 'react';
import { SAMPLE_LOOKS } from './sample';
import type { FeedLook } from './types';

export interface FeedLooksState {
  loading: boolean;
  error: boolean;
  looks: FeedLook[];
  /** Load again after an error. */
  retry: () => void;
}

/**
 * Loads the feed's looks. Until the feed comes from Supabase it resolves the
 * sample looks after ~600 ms so the skeleton, empty and error states can be seen.
 * Pass `source` to load something else (a creator's looks, a runway); it must
 * already be filtered with `feedVisible` so memorial looks never reach a feed.
 */
export function useFeedLooks({ delay = 600, source }: { delay?: number; source?: () => Promise<FeedLook[]> } = {}): FeedLooksState {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [looks, setLooks] = useState<FeedLook[]>([]);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let alive = true;
    const t = setTimeout(() => {
      const p = source ? source() : Promise.resolve(SAMPLE_LOOKS);
      p.then((next) => {
        if (!alive) return;
        setLooks(next);
        setError(false);
        setLoading(false);
      }).catch(() => {
        if (!alive) return;
        setError(true);
        setLoading(false);
      });
    }, delay);
    return () => {
      alive = false;
      clearTimeout(t);
    };
    // `attempt` re-runs the load on retry.
  }, [delay, source, attempt]);

  const retry = useCallback(() => {
    setLoading(true);
    setError(false);
    setAttempt((n) => n + 1);
  }, []);

  return { loading, error, looks, retry };
}
