import type { TextStyle } from 'react-native';
import type { AngleName } from '@/ui';
import { font } from '@/theme/tokens';

/**
 * Data behind the clip editor (design/VideoEdit.dc.html, the x-dc script):
 * templates, the sample timeline, text fonts/sizes/colors and the small helpers
 * the panels share. Nothing here renders.
 */

export type TemplateKey = 'ootw' | 'grwm' | 'fit' | 'shop' | 'ba' | 'day' | 'none';

export interface Template {
  key: TemplateKey;
  label: string;
  /** Short mark drawn in the picker tile: OOTW, GRWM, FIT, $, B|A, 7AM, —. */
  swatch: string;
}

export const TEMPLATES: readonly Template[] = [
  { key: 'ootw', label: 'Outfit of the week', swatch: 'OOTW' },
  { key: 'grwm', label: 'Get ready with me', swatch: 'GRWM' },
  { key: 'fit', label: 'Fit check', swatch: 'FIT' },
  { key: 'shop', label: 'Shop the look', swatch: '$' },
  { key: 'ba', label: 'Before / after', swatch: 'B|A' },
  { key: 'day', label: 'Day in my outfits', swatch: '7AM' },
  { key: 'none', label: 'None', swatch: '—' },
];

export const DEFAULT_TEMPLATE = 'Outfit of the week';

/** The `template` design prop (a label) → its key. Unknown values fall back to the default. */
export const templateKeyFor = (label?: string | null): TemplateKey => TEMPLATES.find((t) => t.label === label)?.key ?? 'ootw';
export const templateLabel = (key: TemplateKey) => TEMPLATES.find((t) => t.key === key)?.label ?? DEFAULT_TEMPLATE;

/** Title drawn on the preview. Before / after reads "Glow-up"; None has no title. */
export const overlayTitle = (key: TemplateKey): string =>
  ({
    ootw: 'Outfit of the week',
    grwm: 'Get ready with me',
    fit: 'Fit check',
    shop: 'Shop the look',
    ba: 'Glow-up',
    day: 'Day in my outfits',
    none: '',
  })[key];

export interface Clip {
  id: string;
  /** Shown in the timeline: the angle name, "Front b" after a split. */
  label: string;
  angle: AngleName;
  /** Recorded length in seconds (0.5 – 15). */
  len: number;
  /** Playback speed: 0.5, 1, 1.5 or 2. */
  speed: number;
}

let nextId = 1;
export const clipId = () => `clip-${nextId++}`;

/** The design's sample contact sheet: Front 2 s, Walk 3 s, Sit 2.5 s, 3/4 2 s, Back 2 s, Detail 1.5 s. */
export const SAMPLE_CLIPS: readonly Omit<Clip, 'id'>[] = [
  { label: 'Front', angle: 'Front', len: 2, speed: 1 },
  { label: 'Walk', angle: 'Walk', len: 3, speed: 1 },
  { label: 'Sit', angle: 'Sit', len: 2.5, speed: 1 },
  { label: '3/4', angle: '3/4', len: 2, speed: 1 },
  { label: 'Back', angle: 'Back', len: 2, speed: 1 },
  { label: 'Detail', angle: 'Detail', len: 1.5, speed: 1 },
];

export const sampleClips = (): Clip[] => SAMPLE_CLIPS.map((c) => ({ ...c, id: clipId() }));

/** Seconds the clip takes on screen at its speed. */
export const effLen = (c: Clip) => c.len / c.speed;
export const totalLen = (clips: readonly Clip[]) => clips.reduce((a, c) => a + effLen(c), 0);
/** Seconds of video before clip `i`. */
export const clipStart = (clips: readonly Clip[], i: number) => clips.slice(0, i).reduce((a, c) => a + effLen(c), 0);
/** Index of the clip playing at `t` seconds (the last clip once past the end). */
export function clipAt(clips: readonly Clip[], t: number) {
  let acc = 0;
  for (let i = 0; i < clips.length; i++) {
    acc += effLen(clips[i]);
    if (t < acc) return i;
  }
  return Math.max(0, clips.length - 1);
}
export const round1 = (n: number) => Math.round(n * 10) / 10;
/** "0:02", "0:02.5" — the design's fmt(). Round first with round1. */
export const fmt = (t: number) => `0:${String(Math.floor(t)).padStart(2, '0')}${t % 1 ? `.${Math.round((t % 1) * 10)}` : ''}`;

export const CLIP_MIN = 0.5;
export const CLIP_MAX = 15;
export const SPEEDS = [0.5, 1, 1.5, 2] as const;
export const TRANSITIONS = ['Slow turn', 'Hard cut', 'Push in', 'Flash'] as const;
export type Transition = (typeof TRANSITIONS)[number];

/* ---------- Text ---------- */

export type FontName = 'Classic' | 'Serif' | 'Script' | 'Typewriter' | 'Marker' | 'Bold block';
export const FONT_NAMES: readonly FontName[] = ['Classic', 'Serif', 'Script', 'Typewriter', 'Marker', 'Bold block'];

/**
 * The six text fonts. Classic is the house Jost; the others are the phone's own
 * faces (Didot, Snell Roundhand, American Typewriter, Marker Felt, Futura on iOS;
 * Android falls back to its default sans).
 */
export function fontStyleFor(name: FontName): TextStyle {
  switch (name) {
    case 'Serif':
      return { fontFamily: 'Didot', fontWeight: '400' };
    case 'Script':
      return {
        fontFamily: 'Snell Roundhand',
        fontWeight: '400',
        fontStyle: 'italic',
      };
    case 'Typewriter':
      return { fontFamily: 'American Typewriter', fontWeight: '400' };
    case 'Marker':
      return { fontFamily: 'Marker Felt', fontWeight: '400' };
    case 'Bold block':
      return {
        fontFamily: 'Futura',
        fontWeight: '800',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
      };
    default:
      return { fontFamily: font.semibold };
  }
}

export type TextSize = 'S' | 'M' | 'L';
export const SIZES: Record<TextSize, number> = { S: 12, M: 16, L: 22 };
export const SIZE_OPTIONS: readonly {
  key: TextSize;
  label: string;
  word: string;
}[] = [
  { key: 'S', label: 'Small', word: 'small' },
  { key: 'M', label: 'Medium', word: 'medium' },
  { key: 'L', label: 'Large', word: 'large' },
];

export type ColorName = 'White' | 'Black' | 'Cream' | 'Oxblood' | 'Blush' | 'Gold';
export const COLORS: readonly { name: ColorName; hex: string }[] = [
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Black', hex: '#1A1A1A' },
  { name: 'Cream', hex: '#F2EAD8' },
  { name: 'Oxblood', hex: '#8E2A22' },
  { name: 'Blush', hex: '#F2B8C6' },
  { name: 'Gold', hex: '#D9A441' },
];
export const colorHex = (name: ColorName) => COLORS.find((c) => c.name === name)?.hex ?? '#FFFFFF';
/** Black and Oxblood text sit on a white box / white outline; the rest on dark. */
export const isDarkText = (name: ColorName) => name === 'Black' || name === 'Oxblood';

export type TextBg = 'None' | 'Box' | 'Outline';
export const TEXT_BGS: readonly TextBg[] = ['None', 'Box', 'Outline'];
export type TextSpan = 'This clip' | 'Whole video';
export const TEXT_SPANS: readonly TextSpan[] = ['This clip', 'Whole video'];

export interface TextStyleChoice {
  f: FontName;
  z: TextSize;
  c: ColorName;
  b: TextBg;
}

export interface TextLayer extends TextStyleChoice {
  id: string;
  /** The words. */
  t: string;
  span: TextSpan;
  /** Clip it belongs to when span is "This clip". */
  clipId: string;
}

/* ---------- Overlay options ---------- */

export const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const;
export const STEPS = ['Base layer', 'Jacket', 'Shoes', 'Bag', 'Jewelry', 'Fragrance'] as const;
export const DAY_LABELS = ['7AM · Coffee run', '12PM · Studio', '6PM · Dinner', '10PM · Out'] as const;
export const OVERLAY_STYLES = ['Clean', 'Bold', 'Editorial'] as const;
export type OverlayStyle = (typeof OVERLAY_STYLES)[number];
export const POSITIONS = ['Top', 'Bottom'] as const;
export type TitlePosition = (typeof POSITIONS)[number];

/** Pieces the Fit check / Shop the look tags point at: label, price, top %, left %. */
export const TAGGED_PIECES: readonly {
  label: string;
  price: string;
  top: `${number}%`;
  left: `${number}%`;
}[] = [
  { label: 'Jacket · Lune Atelier', price: '$420', top: '24%', left: '30%' },
  { label: 'Tee · Common Thread', price: '$38', top: '56%', left: '22%' },
  { label: 'Boots · Rowe', price: '$210', top: '80%', left: '44%' },
];

/* ---------- Captions, adjust, sound ---------- */

export const LANGS = ['English', 'Español', 'Français'] as const;
export type Lang = (typeof LANGS)[number];
export const CAPTION_SAMPLE: Record<Lang, string> = {
  English: 'okay this jacket was $18 at the flea',
  Español: 'esta chaqueta costó 18 dólares',
  Français: 'cette veste m’a coûté 18 dollars',
};
export const CAPTION_STYLES = ['Box', 'Outline', 'Minimal'] as const;
export type CaptionStyle = (typeof CAPTION_STYLES)[number];

export const FILTERS = ['Natural', 'Warm', 'Cool', 'Mono', 'Film'] as const;
export type FilterName = (typeof FILTERS)[number];

/** The figure and stage the preview draws (the design's LOOK.leather). */
export const LOOK = {
  jacket: '#5E3D2B',
  shirt: '#EFEDE6',
  trouser: '#3B2C24',
  shoe: '#161616',
  skin: '#5A3B2B',
  background: '#CBCBC7',
  floor: '#2B2A28',
} as const;
export type LookPalette = { [K in keyof typeof LOOK]: string };

/** The seven tools, in the order of the strip. */
export const TOOLS = [
  { key: 'overlay', label: 'Overlays' },
  { key: 'text', label: 'Text' },
  { key: 'trim', label: 'Trim' },
  { key: 'speed', label: 'Speed' },
  { key: 'captions', label: 'Captions' },
  { key: 'adjust', label: 'Adjust' },
  { key: 'sound', label: 'Sound' },
] as const;
export type ToolKey = (typeof TOOLS)[number]['key'];
export const toolLabel = (k: ToolKey) => TOOLS.find((t) => t.key === k)?.label ?? '';
