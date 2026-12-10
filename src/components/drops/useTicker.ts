import { useEffect, useState } from 'react';

/**
 * Counts whole seconds while `running` is true: one 1 s interval, cleared when
 * it stops or the screen unmounts. Countdowns and the live badge's blink read it.
 */
export function useTicker(running = true): number {
  const [ticks, setTicks] = useState(0);
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setTicks((n) => n + 1), 1000);
    return () => clearInterval(t);
  }, [running]);
  return ticks;
}

/** Seconds left from `start`, ticking down once a second and stopping at 0. */
export function useCountdown(start: number): number {
  const [left, setLeft] = useState(start);
  useEffect(() => {
    if (left <= 0) return;
    const t = setTimeout(() => setLeft((n) => Math.max(0, n - 1)), 1000);
    return () => clearTimeout(t);
  }, [left]);
  return left;
}

const pad = (n: number) => String(n).padStart(2, '0');

/** 3725 → { hh: '01', mm: '02', ss: '05' }. */
export function splitHms(seconds: number) {
  const s = Math.max(0, Math.floor(seconds));
  return { hh: pad(Math.floor(s / 3600)), mm: pad(Math.floor((s % 3600) / 60)), ss: pad(s % 60), h: Math.floor(s / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}
