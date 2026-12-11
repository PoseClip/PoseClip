import { createStore } from '@/state/createStore';
import { draft, Draft, DraftPiece } from '@/state/draft';
import { ANGLES, AngleName } from '@/ui/AngleRing';
import type { Visibility } from '@/lib/rules/memorial';

/**
 * Create-flow state the frozen Draft store has no field for, plus the sample
 * data the design files show. The draft itself (clips, pieces, memorial, gifted,
 * sound, visibility, caption, height) lives in src/state/draft.ts and is only
 * ever written through `draftActions` below.
 */
export interface DraftExtras {
  /** Index of the frame used as the cover (Clips). */
  cover: number;
  /** "Stitch frames into a clip" (Clips). */
  stitch: boolean;
  transition: 'Slow turn' | 'Hard cut' | 'Push in';
  /** "Show prices on the post" (Tag). */
  showPrices: boolean;
  /** "A fit note, in your words" (FitTags). */
  fitNote: string;
  /** Number of the look being created, as the design's "Look 08". */
  lookNumber: number;
}

export const TRANSITIONS: DraftExtras['transition'][] = ['Slow turn', 'Hard cut', 'Push in'];

export const draftExtras = createStore<DraftExtras>({
  cover: 0,
  stitch: true,
  transition: 'Slow turn',
  showPrices: true,
  fitNote: 'Overshirt is roomy, I could size down',
  lookNumber: 8,
});
export const useDraftExtras = draftExtras.use;

/** "Look 08" — the step header label on every create screen. */
export const lookLabel = (n: number) => `Look ${String(n).padStart(2, '0')}`;

/** The four pieces the design's Tag screen "found" in the look. */
export const SAMPLE_PIECES: (DraftPiece & { designer: string; verified: boolean })[] = [
  { id: 'p1', category: 'Jacket', brand: 'Kōbō', name: 'Leather overshirt', sizeWorn: 'M', priceCents: 69000, fit: 'Runs large', earnsCommission: true, gifted: false, designer: '@kobo.studio', verified: true },
  { id: 'p2', category: 'Top', brand: 'Ondine Studio', name: 'Cotton tee', sizeWorn: 'M', priceCents: 6500, fit: 'True to size', earnsCommission: true, gifted: false, designer: '@ondine.studio', verified: true },
  { id: 'p3', category: 'Trousers', brand: 'Maison Verre', name: 'Pleated wool', sizeWorn: '32', priceCents: 34000, fit: 'Runs small', earnsCommission: true, gifted: false, designer: '@maisonverre', verified: true },
  { id: 'p4', category: 'Shoes', brand: 'Lune Atelier', name: 'Penny loafer', sizeWorn: '43', priceCents: 32500, fit: 'True to size', earnsCommission: true, gifted: false, designer: '@lune.atelier', verified: false },
];

/** Designer handles for the sample pieces, by piece id (not part of the frozen DraftPiece shape). */
export const PIECE_DESIGNERS: Record<string, { handle: string; verified: boolean }> = Object.fromEntries(SAMPLE_PIECES.map((p) => [p.id, { handle: p.designer, verified: p.verified }]));

/** Six clips, one per angle, as the shoot leaves them. */
export const SAMPLE_CLIPS: Draft['clips'] = ANGLES.map((angle) => ({ angle, durationMs: angle === 'Walk' ? 4000 : 2500 }));

/** A licensed-library track (AddSound). Only `source: 'library'` ever reaches the draft. */
export interface LibraryTrack {
  id: string;
  title: string;
  meta: string;
  length: string;
  mood: 'Runway' | 'Soft' | 'Street' | 'Evening';
}
export const MOODS = ['All', 'Runway', 'Soft', 'Street', 'Evening'] as const;
export type Mood = (typeof MOODS)[number];
export const LIBRARY_TRACKS: LibraryTrack[] = [
  { id: 't1', title: 'Catwalk Pulse', meta: 'Electronic · Runway', length: '0:30', mood: 'Runway' },
  { id: 't2', title: 'Linen Morning', meta: 'Acoustic · Soft', length: '0:30', mood: 'Soft' },
  { id: 't3', title: 'Concrete Bloom', meta: 'Hip-hop · Street', length: '0:30', mood: 'Street' },
  { id: 't4', title: 'Velvet Hour', meta: 'Jazz · Evening', length: '0:30', mood: 'Evening' },
  { id: 't5', title: 'Mirror Turn', meta: 'House · Runway', length: '0:15', mood: 'Runway' },
  { id: 't6', title: 'Paper Lanterns', meta: 'Piano · Soft', length: '0:15', mood: 'Soft' },
];

const nextId = () => `p${Date.now().toString(36)}${Math.floor(Math.random() * 1000)}`;

/** Every write to the draft goes through here so the rules stay in one place. */
export const draftActions = {
  /** Seeds the six sample clips when the shoot left none (the design always shows six). */
  ensureClips() {
    if (draft.get().clips.length === 0) draft.set({ clips: SAMPLE_CLIPS, selectedClips: SAMPLE_CLIPS.map((c) => c.angle) });
  },
  setSelectedClips(selectedClips: AngleName[]) {
    draft.set({ selectedClips });
  },
  /** Seeds the four found pieces when the draft has none. */
  ensurePieces() {
    if (draft.get().pieces.length === 0) draft.set({ pieces: SAMPLE_PIECES.map(({ designer: _d, verified: _v, ...p }) => p) });
  },
  /** Adds a piece; a tagged designer handle is kept beside it (unverified until the designer confirms). */
  addPiece(p: Omit<DraftPiece, 'id' | 'earnsCommission' | 'gifted'> & Partial<Pick<DraftPiece, 'earnsCommission' | 'gifted'>>, designer?: string) {
    const memorial = draft.get().memorial;
    const piece: DraftPiece = { earnsCommission: !memorial, gifted: false, ...p, id: nextId() };
    if (designer) PIECE_DESIGNERS[piece.id] = { handle: designer, verified: false };
    draft.set((s) => ({ pieces: [...s.pieces, piece] }));
    return piece;
  },
  setPieceFit(id: string, fit: DraftPiece['fit']) {
    draft.set((s) => ({ pieces: s.pieces.map((p) => (p.id === id ? { ...p, fit } : p)) }));
  },
  /** Ticking the memorial box also clears gifted and commission on every piece; the look becomes private. */
  setMemorial(memorial: boolean) {
    draft.set((s) => ({
      memorial,
      gifted: memorial ? false : s.gifted,
      visibility: memorial ? 'private' : s.visibility,
      pieces: s.pieces.map((p) => ({ ...p, earnsCommission: !memorial, gifted: memorial ? false : p.gifted })),
    }));
  },
  setGifted(gifted: boolean) {
    if (draft.get().memorial) return;
    draft.set((s) => ({ gifted, pieces: s.pieces.map((p) => ({ ...p, gifted })) }));
  },
  setHeightIn(inches: number) {
    draft.set({ heightCm: Math.round(inches * 2.54) });
  },
  setCaption(caption: string) {
    draft.set({ caption });
  },
  /** Only tracks from the licensed library can be attached; user uploads never reach the draft. */
  setSound(track: LibraryTrack | null) {
    draft.set({ sound: track ? { id: track.id, title: track.title, source: 'library' } : null });
  },
  setVisibility(visibility: Visibility) {
    draft.set({ visibility: draft.get().memorial ? 'private' : visibility });
  },
  reset() {
    draft.reset();
    draftExtras.reset();
  },
};

export const cmToIn = (cm: number) => Math.round(cm / 2.54);
export const formatHeightIn = (inches: number) => `${Math.floor(inches / 12)}′${inches % 12}″`;
