import React, { useCallback, useState } from 'react';
import { useLocalSearchParams } from 'expo-router';
import { Screen } from '@/ui';
import { ShootStage, CoachMarks, CoachStep, Rect, deriveShootView, SHOOT_TICKS } from '@/components/capture';

/**
 * Coach marks · camera tour (design/CoachCapture.dc.html). Full-screen dark modal.
 * A frozen picture of the shoot (1 / 6, Seeing Front) sits under a scrim with
 * a hole that moves from the viewfinder to the status pill, the ring, the shot
 * list and the controls, each with a tip card. Tap anywhere for the next tip.
 * Links: Skip tour → '/Capture', Let’s shoot → '/Capture'; the frozen header's
 * Close points at '/Main' as in the design but is inert under the tour.
 * Search params: `step=1..5` opens the tour on that tip (default 1).
 */
const STEPS: CoachStep[] = [
  { key: 'finder', title: 'Prop it, step back', body: 'Lean your phone against something at waist height. Step back until your shoes are in the frame.', place: 'below', radius: 18 },
  { key: 'seeing', title: 'We spot the angle', body: 'This tag shows the angle POSECLIP sees. When it matches the one on the list, hold still.', place: 'below', radius: 18 },
  { key: 'ring', title: 'Hold, then it records', body: 'The ring fills while you hold. It turns red and records a 2.5-second clip, then moves on.', place: 'above', radius: 44 },
  { key: 'shots', title: 'Six angles, in order', body: 'Front, walk, sit, 3/4, back, detail. Tap a finished one any time to reshoot it.', place: 'above', radius: 10 },
  { key: 'controls', title: 'Auto, or your call', body: 'Voice cues tell you when to turn. Switch to Manual to tap the shutter yourself, or Skip an angle you can’t do.', place: 'above', radius: 20 },
];

/** The shoot as the tour shows it: first angle, prompt up, ring at "Auto". */
const FROZEN = deriveShootView({ current: 0, k: SHOOT_TICKS.AIM - 1, done: [], mode: 'Auto', voice: true });

export default function CoachCaptureScreen() {
  const { step } = useLocalSearchParams<{ step?: string }>();
  const start = Math.min(STEPS.length, Math.max(1, Number(step) || 1)) - 1;
  const [i, setI] = useState(start);
  const [rects, setRects] = useState<Record<string, Rect>>({});
  const onTarget = useCallback((id: string, rect: Rect) => setRects((prev) => ({ ...prev, [id]: rect })), []);

  return (
    <Screen dark>
      <ShootStage inert view={FROZEN} mode="Auto" voice camera={null} title="Look 08 · Shoot" closeFallback="/Main" nextHref="/Clips" proofHref="/AngleProof" onTarget={onTarget} />
      <CoachMarks steps={STEPS} rects={rects} index={i} onNext={() => setI((v) => Math.min(STEPS.length - 1, v + 1))} onBack={() => setI((v) => Math.max(0, v - 1))} skipHref="/Capture" finalHref="/Capture" finalLabel="Let’s shoot" />
    </Screen>
  );
}
