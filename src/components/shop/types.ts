/** Shared shop data shapes used by Product, CompleteLook, Bag and Checkout. */

export interface Piece {
  id: string;
  brand: string;
  name: string;
  priceCents: number;
  /** Seller account that fulfils the order (Seller Hub). */
  sellerId: string;
  /** Sizes offered, in display order. */
  sizes: readonly string[];
  /** Placeholder tone for the product photo (the /_blob photos aren't shipped). */
  tone: string;
  /** True when a creator's paid tag drove this piece: the "Earns commission" label must show. */
  earnsCommission?: boolean;
  /** Creator whose look drove the sale (10% of the Seller Hub fee). */
  attributedCreator?: string | null;
}

/** A written review. Fit data is self-reported by the reviewer. */
export interface Review {
  id: number | string;
  stars: 1 | 2 | 3 | 4 | 5;
  title: string;
  body: string;
  /** Self-reported fit, e.g. "True to size", "Runs slightly long". */
  fit: string;
  /** Self-reported size worn. */
  size: string;
  by: string;
  when: string;
  video: boolean;
  photo: boolean;
  helpful: number;
  /** "Verified buyer" or "Gifted by Maison Verre, not bought". */
  badge: string;
}

/** A short video review tile. */
export interface VideoReview {
  by: string;
  stars: number;
  /** Duration label, e.g. "0:32". */
  dur: string;
  /** Self-reported size and fit, e.g. "S · True to size". */
  fit: string;
  /** Placeholder figure colours. */
  jacket: string;
  trouser: string;
  skin: string;
  bg: string;
}

/** Colours for a placeholder look tile (a figure on a toned stage). */
export interface LookFigure {
  jacket: string;
  shirt: string;
  trouser: string;
  skin: string;
  bg: string;
  floor: string;
}
