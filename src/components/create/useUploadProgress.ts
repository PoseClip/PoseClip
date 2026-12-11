import { useEffect, useState } from 'react';

/**
 * The design's upload clock: a tick every 60 ms, each angle starting 10 ticks
 * after the one before and filling at 2.5% per tick. Returns per-angle progress
 * and the mean. `start` lets a preview jump straight to 100.
 */
export function useUploadProgress(count: number, start = 0, tickMs = 60) {
  const [t, setT] = useState(start);
  useEffect(() => {
    if (t >= 100) return;
    const id = setInterval(() => setT((v) => Math.min(100, v + 1)), tickMs);
    return () => clearInterval(id);
  }, [t, tickMs]);
  const progress = Array.from({ length: count }, (_, i) => Math.max(0, Math.min(100, Math.round((t - i * 10) * 2.5))));
  const pct = count ? Math.round(progress.reduce((a, b) => a + b, 0) / count) : 100;
  return { progress, pct, done: pct >= 100 };
}
