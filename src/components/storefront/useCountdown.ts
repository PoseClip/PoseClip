import { useEffect, useState } from 'react';

/** Seconds left from `start`, ticking down once a second, never below 0. */
export function useCountdown(start: number) {
  const [left, setLeft] = useState(start);
  useEffect(() => {
    const t = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, []);
  return left;
}

/** "3d 04:12:00". */
export function formatClock(left: number) {
  const p2 = (x: number) => String(x).padStart(2, '0');
  return `${Math.floor(left / 86400)}d ${p2(Math.floor((left % 86400) / 3600))}:${p2(Math.floor((left % 3600) / 60))}:${p2(left % 60)}`;
}
