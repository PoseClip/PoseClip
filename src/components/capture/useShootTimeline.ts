import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { color } from '@/theme/tokens';
import { ANGLES, AngleName, SHOOT_HINT, SHOOT_PROMPT, SHOOT_STEP, SHOOT_TICKS, ShootMode } from './angles';
import { secondsLeft, useTicker } from './useTicker';

export type ShootPhase = 'aim' | 'hold' | 'record' | 'done';
export type ShotState = 'done' | 'now' | 'next';

export interface ShootState {
  /** Index of the angle being shot, or null once all six are done. */
  current: number | null;
  /** Ticks into the current angle's cycle. */
  k: number;
  done: number[];
  mode: ShootMode;
  voice: boolean;
}

/** Everything the viewfinder, shot list and controls show, named as in the design's renderVals(). */
export interface ShootView {
  phase: ShootPhase;
  angle: AngleName | 'All six';
  index: number;
  counter: string;
  line: string;
  seen: string;
  seenOn: boolean;
  recording: boolean;
  secs: string;
  ringColor: string;
  ringProgress: number;
  ringText: string;
  tracking: boolean;
  trackClose: boolean;
  trackColor: string;
  shots: { label: AngleName; state: ShotState }[];
  done: boolean;
}

export interface ShootCallbacks {
  onRecordStart?: (angle: AngleName) => void;
  /** `completed` is false when the recording was skipped or restarted before its 2.5 s. */
  onRecordEnd?: (angle: AngleName, completed: boolean) => void;
}

const { AIM, HOLD, REC } = SHOOT_TICKS;
const INITIAL: ShootState = { current: 0, k: 0, done: [], mode: 'Auto', voice: true };

export const phaseOf = (k: number): ShootPhase => (k < AIM ? 'aim' : k < AIM + HOLD ? 'hold' : 'record');

function nextIncomplete(done: number[], from: number): number | null {
  for (let j = from + 1; j < ANGLES.length; j++) if (!done.includes(j)) return j;
  for (let j = 0; j < ANGLES.length; j++) if (!done.includes(j)) return j;
  return null;
}

export function deriveShootView(s: ShootState): ShootView {
  const allDone = s.current === null;
  const i = s.current ?? ANGLES.length - 1;
  const a = ANGLES[i];
  const phase: ShootPhase = allDone ? 'done' : phaseOf(s.k);
  const k = s.k;
  const p = phase === 'hold' ? (k - AIM) / HOLD : phase === 'record' ? (k - AIM - HOLD) / REC : phase === 'done' ? 1 : 0;
  const seenAngle = phase === 'aim' ? (k < AIM / 2 ? null : a) : a;
  const seenOn = !!seenAngle;
  return {
    phase,
    angle: allDone ? 'All six' : a,
    index: i,
    counter: `${allDone ? ANGLES.length : i + 1} / ${ANGLES.length}`,
    line: allDone
      ? 'Every angle captured. Tap Next to review.'
      : phase === 'aim'
        ? k < AIM / 2
          ? SHOOT_HINT[a]
          : SHOOT_PROMPT[a]
        : phase === 'hold'
          ? 'Hold it…'
          : `Recording ${a}`,
    seen: allDone ? 'Done' : seenAngle ? `Seeing ${seenAngle}` : 'Looking for you',
    seenOn,
    recording: phase === 'record',
    secs: `${(p * (REC / 10)).toFixed(1)}s`,
    ringColor: phase === 'record' ? color.oxblood : color.paper,
    ringProgress: p,
    ringText: phase === 'hold' ? 'Hold' : phase === 'record' ? `${secondsLeft(k - AIM - HOLD, REC)}s` : phase === 'done' ? '✓' : s.mode === 'Auto' ? 'Auto' : 'Tap',
    tracking: seenOn && !allDone,
    trackClose: a === 'Detail' && phase !== 'aim' && !allDone,
    trackColor: phase === 'record' ? color.oxblood : color.paper,
    shots: ANGLES.map((label, j) => ({ label, state: s.done.includes(j) || allDone ? 'done' : j === s.current ? 'now' : 'next' })),
    done: allDone,
  };
}

/**
 * The six-angle state machine from design/Capture.dc.html: each angle aims,
 * holds, then records on a 100 ms tick. Auto runs by itself; Manual and
 * 360° Clip wait for the shutter and only tick while recording. Skip marks
 * the angle done without a clip; tapping a finished shot reshoots it.
 */
export function useShootTimeline(callbacks: ShootCallbacks = {}) {
  const [s, setS] = useState<ShootState>(INITIAL);
  const ref = useRef(s);
  const cbs = useRef(callbacks);
  useEffect(() => {
    cbs.current = callbacks;
  });

  const update = useCallback((fn: (prev: ShootState) => ShootState) => {
    const next = fn(ref.current);
    if (next === ref.current) return;
    ref.current = next;
    setS(next);
  }, []);

  const tick = useCallback(() => {
    update((prev) => {
      if (prev.current === null) return prev;
      const a = ANGLES[prev.current];
      const k = prev.k + 1;
      if (phaseOf(prev.k) !== 'record' && k < SHOOT_STEP && phaseOf(k) === 'record') cbs.current.onRecordStart?.(a);
      if (k >= SHOOT_STEP) {
        cbs.current.onRecordEnd?.(a, true);
        const done = [...prev.done, prev.current];
        return { ...prev, done, current: nextIncomplete(done, prev.current), k: 0 };
      }
      return { ...prev, k };
    });
  }, [update]);

  const view = useMemo(() => deriveShootView(s), [s]);
  const running = s.mode === 'Auto' ? !view.done : view.phase === 'record';
  useTicker(running, tick);

  const shutter = useCallback(() => {
    update((prev) => {
      if (prev.current === null || phaseOf(prev.k) === 'record') return prev;
      cbs.current.onRecordStart?.(ANGLES[prev.current]);
      return { ...prev, k: AIM + HOLD };
    });
  }, [update]);

  const skip = useCallback(() => {
    update((prev) => {
      if (prev.current === null) return prev;
      if (phaseOf(prev.k) === 'record') cbs.current.onRecordEnd?.(ANGLES[prev.current], false);
      const done = [...prev.done, prev.current];
      return { ...prev, done, current: nextIncomplete(done, prev.current), k: 0 };
    });
  }, [update]);

  const pickShot = useCallback(
    (j: number) => {
      update((prev) => {
        if (!prev.done.includes(j) || prev.current === j) return prev;
        if (prev.current !== null && phaseOf(prev.k) === 'record') cbs.current.onRecordEnd?.(ANGLES[prev.current], false);
        return { ...prev, done: prev.done.filter((d) => d !== j), current: j, k: 0 };
      });
    },
    [update],
  );

  const pickMode = useCallback(
    (mode: ShootMode) => {
      update((prev) => (mode === 'Auto' && prev.current === null ? { ...INITIAL, voice: prev.voice } : { ...prev, mode }));
    },
    [update],
  );

  const toggleVoice = useCallback(() => update((prev) => ({ ...prev, voice: !prev.voice })), [update]);

  return { state: s, view, shutter, skip, pickShot, pickMode, toggleVoice };
}
