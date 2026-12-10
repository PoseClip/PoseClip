import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { color } from '@/theme/tokens';
import { PROOF_ANGLES, PROOF_PROMPT, PROOF_STEP, PROOF_TICKS, ProofAngle } from './angles';
import type { ShotState } from './useShootTimeline';
import { useTicker } from './useTicker';

export type ProofPhase = 'aim' | 'check' | 'rec' | 'done';

export interface ProofCheck {
  t: string;
  on: boolean;
}

export interface ProofView {
  phase: ProofPhase;
  index: number;
  angle: ProofAngle | 'All four';
  counter: string;
  line: string;
  chip: string;
  chipBg: string;
  chipFg: string;
  chipDot: string;
  checks: ProofCheck[];
  /** The figure slides in from the right during the first 0.8 s of aiming. */
  offTarget: boolean;
  ghostOpacity: number;
  shots: { label: string; state: ShotState }[];
  done: boolean;
}

export interface ProofCallbacks {
  onRecordStart?: (angle: ProofAngle) => void;
  onRecordEnd?: (angle: ProofAngle, completed: boolean) => void;
}

const { AIM, CHECK } = PROOF_TICKS;
const phaseOf = (k: number): ProofPhase => (k < AIM ? 'aim' : k < AIM + CHECK ? 'check' : 'rec');

export function deriveProofView(t: number): ProofView {
  const done = t >= PROOF_STEP * PROOF_ANGLES.length;
  const i = Math.min(PROOF_ANGLES.length - 1, Math.floor(t / PROOF_STEP));
  const k = t - i * PROOF_STEP;
  const a = PROOF_ANGLES[i];
  const phase: ProofPhase = done ? 'done' : phaseOf(k);
  const ok = phase !== 'aim';
  const checks: ProofCheck[] = [
    { t: 'Full body', on: k > 4 || ok },
    { t: `Angle ${a.toLowerCase()}`, on: ok },
    { t: 'Light even', on: k > 10 || ok },
  ];
  return {
    phase,
    index: i,
    angle: done ? 'All four' : a,
    counter: `${done ? PROOF_ANGLES.length : i + 1} / ${PROOF_ANGLES.length}`,
    line: done ? 'Every angle passed the pose check.' : phase === 'aim' ? PROOF_PROMPT[a] : phase === 'check' ? 'Checking the angle… hold still' : `Recording ${a.toLowerCase()}`,
    chip: done ? 'Angle Proof ready' : phase === 'aim' ? 'Match the outline' : phase === 'check' ? 'Pose matched' : 'Rec',
    chipBg: phase === 'aim' ? 'rgba(255,255,255,.85)' : phase === 'rec' ? color.oxblood : color.ink,
    chipFg: phase === 'aim' ? color.ink : color.paper,
    chipDot: phase === 'aim' ? color.darkMuted : color.ember,
    checks: done ? [] : checks,
    offTarget: !done && phase === 'aim' && k < 8,
    ghostOpacity: phase === 'aim' ? 1 : phase === 'check' ? 0.5 : 0,
    shots: PROOF_ANGLES.map((label, j) => {
      const st: ShotState = done || j < i ? 'done' : j === i ? 'now' : 'next';
      return { label: (st === 'done' ? '✓ ' : '') + label, state: st };
    }),
    done,
  };
}

/**
 * The Angle Proof four-shot timeline (design/AngleProof.dc.html): aim 1.6 s,
 * pose check 1.0 s, record 1.8 s per angle, running on its own. The shutter
 * skips the rest of the aim and goes straight to the check.
 * The pose check is a timed simulation: POSECLIP does no face or body detection.
 */
export function useProofTimeline(callbacks: ProofCallbacks = {}) {
  const [t, setT] = useState(0);
  const ref = useRef(0);
  const cbs = useRef(callbacks);
  useEffect(() => {
    cbs.current = callbacks;
  });
  const max = PROOF_STEP * PROOF_ANGLES.length;

  const set = useCallback((next: number) => {
    ref.current = next;
    setT(next);
  }, []);

  const tick = useCallback(() => {
    const prev = ref.current;
    if (prev >= max) return;
    const next = prev + 1;
    const i = Math.floor(prev / PROOF_STEP);
    const a = PROOF_ANGLES[i];
    const kPrev = prev - i * PROOF_STEP;
    const kNext = next - i * PROOF_STEP;
    if (phaseOf(kPrev) !== 'rec' && kNext < PROOF_STEP && phaseOf(kNext) === 'rec') cbs.current.onRecordStart?.(a);
    if (kNext >= PROOF_STEP) cbs.current.onRecordEnd?.(a, true);
    set(next);
  }, [max, set]);

  const view = useMemo(() => deriveProofView(t), [t]);
  useTicker(!view.done, tick);

  const shutter = useCallback(() => {
    const prev = ref.current;
    const i = Math.floor(prev / PROOF_STEP);
    if (prev >= max || phaseOf(prev - i * PROOF_STEP) !== 'aim') return;
    set(i * PROOF_STEP + AIM);
  }, [max, set]);

  const restart = useCallback(() => set(0), [set]);

  return { t, view, shutter, restart };
}
