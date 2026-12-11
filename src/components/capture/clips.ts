import { createStore } from '@/state/createStore';
import { draft } from '@/state/draft';
import { ANGLES, AngleName, ProofAngle } from './angles';

/**
 * Clip bookkeeping for the create flow. The six-angle shoot writes into the
 * shared draft (src/state/draft.ts) through its `set` action so Clips →
 * VideoEdit → … pick the clips up; Angle Proof keeps its own four shots here.
 * A clip without a `uri` was recorded in the mock camera (or skipped).
 */
export interface Clip<A extends string = AngleName> {
  angle: A;
  uri?: string;
  durationMs: number;
}

/** Upsert the clip for one angle in the draft, keeping the ANGLES order. */
export function saveDraftClip(angle: AngleName, uri: string | undefined, durationMs: number) {
  draft.set((prev) => {
    const rest = prev.clips.filter((c) => c.angle !== angle);
    const clips = [...rest, { angle, uri, durationMs }].sort((a, b) => ANGLES.indexOf(a.angle) - ANGLES.indexOf(b.angle));
    const selected = prev.selectedClips.includes(angle) ? prev.selectedClips : [...prev.selectedClips, angle];
    return { clips, selectedClips: selected };
  });
}

/** Drop a clip (retake). */
export function clearDraftClip(angle: AngleName) {
  draft.set((prev) => ({
    clips: prev.clips.filter((c) => c.angle !== angle),
    selectedClips: prev.selectedClips.filter((a) => a !== angle),
  }));
}

/** Start a fresh six-angle shoot. */
export function resetDraftClips() {
  draft.set({ clips: [], selectedClips: [] });
}

export const useDraftClips = () => draft.use((s) => s.clips);

export interface ProofState {
  clips: Clip<ProofAngle>[];
  /** Set once the four shots have been reviewed and posted with the badge. */
  posted: boolean;
}

/** The Angle Proof shoot: four set shots and whether they were posted. */
export const proof = createStore<ProofState>({ clips: [], posted: false });
export const useProof = proof.use;

export function saveProofClip(angle: ProofAngle, uri: string | undefined, durationMs: number) {
  proof.set((prev) => ({ clips: [...prev.clips.filter((c) => c.angle !== angle), { angle, uri, durationMs }] }));
}

export function resetProof() {
  proof.reset();
}
