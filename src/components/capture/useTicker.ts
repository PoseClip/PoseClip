import { useEffect, useRef } from 'react';
import { TICK_MS } from './angles';

/**
 * Calls `onTick` every `ms` while `running`. The design's capture screens
 * advance their state machines on a 100 ms tick, which this hook mirrors.
 */
export function useTicker(running: boolean, onTick: () => void, ms: number = TICK_MS) {
  const cb = useRef(onTick);
  useEffect(() => {
    cb.current = onTick;
  });
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => cb.current(), ms);
    return () => clearInterval(t);
  }, [running, ms]);
}

/**
 * Seconds left in a phase of `totalTicks`, as the ring text shows it ("3s", "2s", "1s").
 */
export function secondsLeft(k: number, totalTicks: number) {
  return Math.max(0, Math.ceil((totalTicks - k) / (1000 / TICK_MS)));
}
