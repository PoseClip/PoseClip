import { round } from '@/lib/rules/fees';
import type { Region } from '@/lib/rules/account';
import { bag, bagActions, type BagItem } from '@/state/bag';

/** One bought piece on an order. Amounts are integer cents. */
export interface OrderLine {
  id: string;
  name: string;
  /** Color · size, as the design prints it ("Cream · S"). */
  variant: string;
  priceCents: number;
  /** Toned block used in place of the product photo. */
  tone: string;
}

export interface Order {
  number: string;
  seller: string;
  /** Legal name shown on the withdrawal screen. */
  sellerLegalName?: string;
  /** Where the seller trades from: EU/UK business sellers carry the 14-day withdrawal right. */
  sellerRegion: Region;
  lines: OrderLine[];
  /** Card the order was paid with, as printed ("Visa •• 4821"). */
  paidWith: string;
  carrier?: string;
  tracking?: string;
}

/** Sample order from the design files: two pieces from Look 01, shipped by UPS. */
export const ORDER_48213: Order = {
  number: 'PC-48213',
  seller: 'Maison Verre',
  sellerLegalName: 'Maison Verre SAS',
  sellerRegion: 'eu',
  lines: [
    { id: 'b', name: 'Soft-shoulder blazer', variant: 'Cream · S', priceCents: 52000, tone: '#CBCBC7' },
    { id: 't', name: 'Pleated trouser', variant: 'Cream · 28', priceCents: 34000, tone: '#E2E2DE' },
  ],
  paidWith: 'Visa •• 4821',
  carrier: 'UPS Ground',
  tracking: '1Z 84F2 0391 7720',
};

/** The other active order in the design: a slingback still being prepared. */
export const ORDER_48409: Order = {
  number: 'PC-48409',
  seller: 'Lune Atelier',
  sellerRegion: 'us',
  lines: [{ id: 's', name: 'Slingback in oxblood', variant: 'Size 38', priceCents: 26000, tone: '#8E2A22' }],
  paidWith: 'Visa •• 4821',
};

/** The bag the design opens with (Bag.dc.html): the two Look 01 pieces, one of each. */
export const SAMPLE_BAG: Omit<BagItem, 'id' | 'qty'>[] = [
  { pieceId: 'mv-soft-shoulder-blazer', brand: 'Maison Verre', name: 'Soft-shoulder blazer', priceCents: 52000, size: 'S', color: 'Cream', sellerId: 'maison-verre', attributedCreator: 'noor.wears' },
  { pieceId: 'mv-pleated-trouser', brand: 'Maison Verre', name: 'Pleated trouser', priceCents: 34000, size: '28', color: 'Cream', sellerId: 'maison-verre', attributedCreator: 'noor.wears' },
];

let sampleSeeded = false;
/**
 * The first time a shop screen opens with nothing in the bag, the design's two Look 01
 * pieces are added so Product's bag badge ("2") and the Bag screen preview as drawn.
 */
export function seedSampleBag() {
  if (sampleSeeded) return;
  sampleSeeded = true;
  if (bag.get().items.length === 0) SAMPLE_BAG.forEach((p) => bagActions.add(p));
}

/** Garment line drawings (64 × 48 viewBox) the bag draws on each piece's toned block, by piece id. */
export const PIECE_OUTLINES: Record<string, string> = {
  'mv-soft-shoulder-blazer': 'M22 8 L32 13 L42 8 L54 16 L50 40 L43 38 L43 44 L21 44 L21 38 L14 40 L10 16 Z M32 13 L32 44',
  'mv-pleated-trouser': 'M20 6 H44 L48 44 H38 L32 18 L26 44 H16 Z',
};

/** "Cream · S" — the variant line the bag prints under a piece. */
export const bagVariant = (item: Pick<BagItem, 'color' | 'size'>) => [item.color, item.size].filter(Boolean).join(' · ');

/**
 * Sales tax on the sample Brooklyn address (NYC combined rate), collected by POSECLIP.
 * Not a POSECLIP fee: those live in src/lib/rules/fees.ts. $860 → $76.33 as in the design.
 */
export const SAMPLE_TAX_RATE = 0.08875;
export const salesTaxCents = (subtotalCents: number) => round(subtotalCents * SAMPLE_TAX_RATE);

export const linesSubtotalCents = (lines: OrderLine[]) => lines.reduce((a, l) => a + l.priceCents, 0);

/** Buyer-facing totals: the total is everything the buyer pays, no added fees. */
export function checkoutTotals(subtotalCents: number, shippingCents: number) {
  const taxCents = salesTaxCents(subtotalCents);
  return { subtotalCents, shippingCents, taxCents, totalCents: subtotalCents + shippingCents + taxCents };
}

/** The sample order's total as printed across Checkout, PaymentDeclined and ParentApproval ($936.33). */
export const SAMPLE_ORDER_TOTAL_CENTS = checkoutTotals(linesSubtotalCents(ORDER_48213.lines), 0).totalCents;

/** Delivery options from Checkout.dc.html. */
export const SHIPPING_OPTIONS = [
  { name: 'Standard', when: 'Arrives Dec 8–10', priceCents: 0 },
  { name: 'Express', when: 'Arrives Dec 4', priceCents: 1800 },
] as const;
