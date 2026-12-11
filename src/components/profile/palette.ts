import type { Href } from 'expo-router';
import type { AngleName } from '@/ui';

/**
 * Placeholder tones from the profile design files (PAL in Profile/PersonProfile.dc.html).
 * The sample photos (/_blob) are not shipped, so every look is a Figure in one of these palettes.
 */
export interface Tone {
  /** Jacket. */
  j: string;
  /** Shirt / vee. */
  tc: string;
  /** Trousers. */
  p: string;
  skin: string;
  /** Tile background. */
  bg: string;
  /** Floor band at the bottom of the tile. */
  floor: string;
}

export const PAL = {
  cream: { j: '#E4DDCD', tc: '#F6F4EE', p: '#E4DDCD', skin: '#5A3B2B', bg: '#CBCBC7', floor: '#2B2A28' },
  leather: { j: '#5E3D2B', tc: '#EFEDE6', p: '#3B2C24', skin: '#5A3B2B', bg: '#CBCBC7', floor: '#2B2A28' },
  black: { j: '#1A1A1A', tc: '#1A1A1A', p: '#1A1A1A', skin: '#5A3B2B', bg: '#EDEDEA', floor: '#E1E1DD' },
  oxblood: { j: '#6E1E24', tc: '#151515', p: '#1E1E1E', skin: '#5A3B2B', bg: '#D6D1C8', floor: '#2B2A28' },
  mint: { j: '#BFD8D2', tc: '#BFD8D2', p: '#2A2A2A', skin: '#5A3B2B', bg: '#E2E2DE', floor: '#2B2A28' },
  stone: { j: '#BDB6A8', tc: '#2B2B2B', p: '#8C8478', skin: '#5A3B2B', bg: '#CBCBC7', floor: '#2B2A28' },
} as const satisfies Record<string, Tone>;

export type ToneName = keyof typeof PAL;

/** The angle a tile shows. 'Side' is the design's scaleX(.8) turn. */
export type TileAngle = AngleName | 'Side';

export interface LookTileData {
  key: string;
  tone: Tone;
  /** Fixed angle. Ignored when `multi` is set (the tile then cycles through all six). */
  angle?: TileAngle;
  /** Small uppercase badge at the top left ("Clip", "@ava.lune", "Runway"). */
  badge?: string;
  /** Accessibility label. Defaults to "Look". */
  name?: string;
  /** Six-angle look: shows the angle pill and cycles. Opens /Angles. */
  multi?: boolean;
  /** Shows the "Earns commission" label. */
  paid?: boolean;
  href?: Href;
}

/** Shorthand used by the screens, mirroring the design's `T()` helper. */
export function look(key: string, tone: ToneName, opts: Omit<LookTileData, 'key' | 'tone'> = {}): LookTileData {
  return { key, tone: PAL[tone], ...opts };
}

export interface LookbookData {
  key: string;
  tone: Tone;
  title: string;
  meta: string;
  href?: Href;
}

/** Initials for an avatar: first letter of the first two words. */
export const initials = (name: string) =>
  name
    .split(' ')
    .map((x) => x[0] ?? '')
    .join('')
    .slice(0, 2);
