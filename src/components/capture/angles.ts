import { ANGLES, AngleName } from '@/ui/AngleRing';

export { ANGLES };
export type { AngleName };

/** Copy for the six-angle shoot (design/Capture.dc.html). */
export const SHOOT_PROMPT: Record<AngleName, string> = {
  Front: 'Face the camera, arms relaxed',
  Walk: 'Walk toward the camera',
  Sit: 'Take a seat, lean back',
  '3/4': 'Turn halfway, look over your shoulder',
  Back: 'Turn your back to the camera',
  Detail: 'Bring the phone close to one piece',
};

export const SHOOT_HINT: Record<AngleName, string> = {
  Front: 'Step back a little',
  Walk: 'Start walking when ready',
  Sit: 'Find a seat in the frame',
  '3/4': 'A little further round',
  Back: 'Keep turning',
  Detail: 'Closer to the piece',
};

/** One cycle per angle: aim 1.4 s → hold 0.8 s → record 2.5 s, in 100 ms ticks. */
export const SHOOT_TICKS = { AIM: 14, HOLD: 8, REC: 25 } as const;
export const SHOOT_STEP = SHOOT_TICKS.AIM + SHOOT_TICKS.HOLD + SHOOT_TICKS.REC;
export const SHOOT_CLIP_MS = SHOOT_TICKS.REC * 100;

export type ShootMode = 'Auto' | 'Manual' | '360° Clip';
export const SHOOT_MODES: ShootMode[] = ['Auto', 'Manual', '360° Clip'];

/** The four set shots of Angle Proof (design/AngleProof.dc.html). */
export const PROOF_ANGLES = ['Front', 'Side', 'Back', 'Walk'] as const;
export type ProofAngle = (typeof PROOF_ANGLES)[number];

export const PROOF_PROMPT: Record<ProofAngle, string> = {
  Front: 'Stand inside the outline, arms relaxed',
  Side: 'Turn to your right, full profile',
  Back: 'Turn your back to the camera',
  Walk: 'Walk toward the camera, 4 steps',
};

/** Aim 1.6 s → check 1.0 s → record 1.8 s, in 100 ms ticks. */
export const PROOF_TICKS = { AIM: 16, CHECK: 10, REC: 18 } as const;
export const PROOF_STEP = PROOF_TICKS.AIM + PROOF_TICKS.CHECK + PROOF_TICKS.REC;
export const PROOF_CLIP_MS = PROOF_TICKS.REC * 100;

/** Tick length shared by every capture timeline. */
export const TICK_MS = 100;
