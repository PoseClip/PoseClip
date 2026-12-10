import { createStore } from './createStore';
import type { AngleName } from '@/ui/AngleRing';

export interface DraftPiece {
  id: string;
  category: string;
  brand: string;
  name: string;
  priceCents?: number;
  sizeWorn?: string;
  fit?: 'Runs small' | 'True to size' | 'Runs large';
  earnsCommission: boolean;
  gifted: boolean;
}

export interface Draft {
  clips: { angle: AngleName; uri?: string; durationMs: number }[];
  selectedClips: AngleName[];
  template: string;
  caption: string;
  pieces: DraftPiece[];
  heightCm?: number;
  memorial: boolean;
  gifted: boolean;
  sound: { id: string; title: string; source: 'library' | 'own' } | null;
  visibility: 'public' | 'followers' | 'private';
}

/** The look being created across Capture → Clips → VideoEdit → Tag → FitTags → AddSound → Posting. */
export const draft = createStore<Draft>({
  clips: [],
  selectedClips: [],
  template: 'Outfit of the week',
  caption: '',
  pieces: [],
  memorial: false,
  gifted: false,
  sound: null,
  visibility: 'public',
});

export const useDraft = draft.use;
