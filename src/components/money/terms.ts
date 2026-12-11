/**
 * Payout terms the money screens print that are not (yet) in src/lib/rules/fees.ts.
 * Named here so no screen types a raw number into its copy. Fee rates themselves
 * (Seller Hub 20%, creator/POSECLIP 10/10, card 2.9% + 30¢, collabs 85%) always come
 * from fees.ts. TODO: move these into src/lib/rules/fees.ts (and the server) with tests.
 */

/** Instant transfer to a debit card: 1.5% for Standard creators, 50¢ minimum; free for Top creators. */
export const INSTANT_TRANSFER_RATE = 0.015;
export const INSTANT_TRANSFER_MIN_CENTS = 50;

/** Payouts pause this long after the payout bank account changes. */
export const BANK_CHANGE_HOLD_HOURS = 24;

/** Return windows run 14 to 30 days after delivery (creatorPayReleaseDate clamps to these). */
export const RETURN_WINDOW_MIN_DAYS = 14;
export const RETURN_WINDOW_MAX_DAYS = 30;

/** Top creator: $10,000+ in sales driven over 90 days, under 20% returned. */
export const TOP_CREATOR_SALES_CENTS = 1_000_000;
export const TOP_CREATOR_WINDOW_DAYS = 90;
export const TOP_CREATOR_MAX_RETURN_RATE = 0.2;

/** Collab fees are paid within 72 hours of the post going live. */
export const COLLAB_PAY_HOURS = 72;

/** Tax forms: 1099-NEC at $2,000+ a year; 1099-K at $20,000 and 200 sales (federal). */
export const FORM_1099_NEC_CENTS = 200_000;
export const FORM_1099_K_CENTS = 2_000_000;
export const FORM_1099_K_SALES = 200;

/** Instant-transfer fee for Standard creators (Top creators pay nothing). */
export function instantTransferFee(cents: number, topCreator = false): number {
  if (topCreator || cents <= 0) return 0;
  return Math.max(INSTANT_TRANSFER_MIN_CENTS, Math.round(cents * INSTANT_TRANSFER_RATE));
}
