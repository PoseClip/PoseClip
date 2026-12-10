import type { Href } from 'expo-router';
import type { AngleName } from '@/ui';

/** One tagged piece in a look (design/Main.dc.html `P`). */
export interface FeedPiece {
  id: string;
  /** Category label: Tank, Blazer, Trousers, Loafers. */
  cat: string;
  brand: string;
  item: string;
  /** Display price, e.g. "$520". */
  price: string;
  priceCents: number;
  /** "Noor wears S · runs small". */
  worn: string;
  fabric: string;
  /** Designer handle, e.g. "@maisonverre". */
  designer: string;
  /** "In 412 looks". */
  looks: string;
  /** Line icon path in a 64 × 48 box. */
  icon: string;
  /** Hotspot box [left, top, width, height] in design pixels on the 390 × 844 screen (top measured from the screen top). */
  box: [number, number, number, number];
  /** Paid tag: the look "Earns commission" on this piece. */
  paid?: boolean;
  sellerId: string;
}

export interface FeedCreator {
  handle: string;
  initials: string;
  href: Href;
  /** "stylist" — used under quotes. */
  role?: string;
}

/** A look in the feed, as the three feed screens show it. */
export interface FeedLook {
  id: string;
  /** "Look 01". */
  number: string;
  /** Two-line title, "Cream\nTailoring". */
  title: string;
  creator: FeedCreator;
  /** Caption; @handles listed in `mentions` become links. */
  caption: string;
  mentions: { handle: string; href: Href }[];
  /** Short chips under the caption, e.g. "Blazer $520". */
  chips: { label: string; href: Href }[];
  pieces: FeedPiece[];
  /** "4 pieces · $1,280". */
  summary: string;
  likes: number;
  comments: number;
  /** Pull quote for the photos page. */
  quote?: string;
  /** Figure colors. */
  jacket: string;
  shirt: string;
  trouser: string;
  skin: string;
  /** Default angle for the pose page. */
  angle?: AngleName;
  /** Photo crops for the photos page. */
  crops: FeedCrop[];
  /** Hashtags; checked against the memorial rule with the caption. */
  tags?: string[];
}

/** A close-up crop of the figure (design/Look.dc.html `C`). */
export interface FeedCrop {
  n: string;
  detail: string;
  brand: string;
  item: string;
  price: string;
  /** Transform origin in CSS terms, e.g. "50% 20%". */
  origin: string;
  scale: number;
  height: number;
  /** Grid columns spanned (1 or 2). */
  span: 1 | 2;
  /** Where the photo opens; the Photos page falls back to '/Product'. */
  href?: Href;
}

/** Which of the three feed pages is showing. */
export type FeedPage = 'pose' | 'photos' | 'angles';

/** True when any piece has a paid tag: the "Earns commission" label must show. */
export const earnsCommission = (look: Pick<FeedLook, 'pieces'>) => look.pieces.some((p) => p.paid);

/** Format a like count the way the design does: 12400 → "12.4k". */
export const formatCount = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, '')}k` : String(n));
