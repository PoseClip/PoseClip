/**
 * Money rules from docs/PRODUCT_RULES.md and docs/CANVAS_NOTES.md.
 * All amounts are integer cents. The same numbers are enforced on the server
 * (supabase/migrations) — keep the two in step.
 */

export const SELLER_HUB_FEE = 0.2; // flat 20% on every Seller Hub sale, Free and Pro alike
export const CREATOR_SHARE_OF_FEE = 0.1; // 10% to the creator whose look drove the sale
export const POSECLIP_SHARE_OF_FEE = 0.1; // 10% to POSECLIP when a creator drove the sale
export const CARD_PROCESSING_RATE = 0.029; // 2.9% + 30¢, charged to the designer on top
export const CARD_PROCESSING_FIXED_CENTS = 30;
export const COLLAB_CREATOR_SHARE = 0.85; // paid collabs and brand deals: creators 85%, POSECLIP 15%
export const FIT_SCORE_MAX_CREATOR_SHARE = 0.9; // Fit Score raises the creator split up to 90%
export const FIT_CASTING_FEE = 0.25; // Fit Casting: POSECLIP takes 25%
export const SIZE_RUN_PREORDER_FEE = 0.15; // size-run pre-orders: 15%
export const MADE_TO_DEMAND_FEE = 0.1; // 10% fee on funded drops, nobody charged if it doesn't fund
export const RESALE_FEE = 0.1; // 10% each time, original creator credited
export const FIT_VERIFIED_BRAND_RATE = 0.25; // fit-verified tier: brands pay 25% instead of 20%
export const NEW_SELLER_HOLD_RATE = 0.1; // first 30 days: 10% of each payout held 30 days for returns
export const NEW_SELLER_HOLD_DAYS = 30;
export const NEW_SELLER_PERIOD_DAYS = 30;
export const FOUNDING_BRAND_WAIVER_DAYS = 90; // POSECLIP's 10% share waived for the first 90 days

export const PRO_MONTHLY_CENTS = 2900; // Seller Hub Pro $29 a month
export const PRO_YEARLY_CENTS = 29000; // or $290 a year
export const PRO_TRIAL_DAYS = 14; // one per business
export const INSIDER_MONTHLY_CENTS = 599; // optional, later
export const INSIDER_YEARLY_CENTS = 4900;
export const CASH_OUT_MIN_CENTS = 10000; // creator cash-out $100 minimum, W-9 first

export const round = (n: number) => Math.round(n);

export interface SellerHubSplit {
  saleCents: number;
  feeCents: number;
  creatorCents: number;
  poseclipCents: number;
  cardProcessingCents: number;
  /** What the designer receives after the 20% fee and card processing. */
  designerNetCents: number;
}

export interface SellerHubOptions {
  /** True when a creator's look drove the sale (30-day, last look viewed attribution). */
  creatorDrove: boolean;
  /** Founding brand inside its first 90 days: POSECLIP's 10% share is waived. */
  foundingWaiver?: boolean;
  /** Fit-verified tier: the brand pays 25% instead of 20% on fit-matched orders. */
  fitVerified?: boolean;
}

/**
 * Seller Hub sale split. Flat 20%: 10% creator + 10% POSECLIP when a creator
 * drove the sale, otherwise POSECLIP keeps the full 20%. Card processing
 * (2.9% + 30¢) is charged to the designer on top of the fee.
 */
export function splitSellerHubSale(saleCents: number, opts: SellerHubOptions): SellerHubSplit {
  if (!Number.isInteger(saleCents) || saleCents < 0) throw new RangeError('saleCents must be a non-negative integer');
  const rate = opts.fitVerified ? FIT_VERIFIED_BRAND_RATE : SELLER_HUB_FEE;
  const feeCents = round(saleCents * rate);
  const creatorCents = opts.creatorDrove ? round(saleCents * CREATOR_SHARE_OF_FEE) : 0;
  // Fit-verified orders: the brand pays 25%. The creator who drove the sale still gets 10% of the sale and
  // POSECLIP the rest of the fee (15%). CANVAS_NOTES.md pairs the 25% with "creators 85%, PoseClip 15%";
  // if that means 85% of the fee, change CREATOR_SHARE_OF_FEE here and in split_seller_hub_sale together.
  // TODO(product): confirm the fit-verified creator share.
  let poseclipCents = feeCents - creatorCents;
  if (opts.foundingWaiver && opts.creatorDrove) poseclipCents = Math.max(0, poseclipCents - round(saleCents * POSECLIP_SHARE_OF_FEE));
  else if (opts.foundingWaiver) poseclipCents = Math.max(0, poseclipCents - round(saleCents * POSECLIP_SHARE_OF_FEE));
  const cardProcessingCents = cardProcessing(saleCents);
  const designerNetCents = saleCents - creatorCents - poseclipCents - cardProcessingCents;
  return { saleCents, feeCents: creatorCents + poseclipCents, creatorCents, poseclipCents, cardProcessingCents, designerNetCents };
}

/** Card processing: 2.9% + 30¢ (zero for a zero sale). */
export function cardProcessing(saleCents: number): number {
  if (saleCents <= 0) return 0;
  return round(saleCents * CARD_PROCESSING_RATE) + CARD_PROCESSING_FIXED_CENTS;
}

/** Paid collabs, brand deals and brand-paid Angle Proof shoots: creators 85%, POSECLIP 15%. */
export function splitCollab(amountCents: number, creatorShare = COLLAB_CREATOR_SHARE) {
  const share = Math.min(FIT_SCORE_MAX_CREATOR_SHARE, Math.max(COLLAB_CREATOR_SHARE, creatorShare));
  const creatorCents = round(amountCents * share);
  return { amountCents, creatorCents, poseclipCents: amountCents - creatorCents, creatorShare: share };
}

/**
 * Fit Score raises the creator split on collab fees from 85% toward 90% as the
 * creator's fit-return rate falls. Linear: 0% returns → 90%, ≥ 20% returns → 85%.
 */
export function creatorShareForReturnRate(returnRate: number): number {
  const r = Math.min(0.2, Math.max(0, returnRate));
  return round((FIT_SCORE_MAX_CREATOR_SHARE - (r / 0.2) * (FIT_SCORE_MAX_CREATOR_SHARE - COLLAB_CREATOR_SHARE)) * 1000) / 1000;
}

/** A payout for a new seller (first 30 days) holds 10% for 30 days to cover returns. */
export function newSellerHold(payoutCents: number, sellerAgeDays: number) {
  if (sellerAgeDays >= NEW_SELLER_PERIOD_DAYS) return { heldCents: 0, releasedCents: payoutCents, releaseAfterDays: 0 };
  const heldCents = round(payoutCents * NEW_SELLER_HOLD_RATE);
  return { heldCents, releasedCents: payoutCents - heldCents, releaseAfterDays: NEW_SELLER_HOLD_DAYS };
}

/** Creator pay is released when that order's return window closes (14–30 days after delivery). */
export function creatorPayReleaseDate(deliveredAt: Date, returnWindowDays: number): Date {
  const days = Math.min(30, Math.max(14, returnWindowDays));
  return new Date(deliveredAt.getTime() + days * 86_400_000);
}

export function canCashOut(availableCents: number, taxFormOnFile: boolean) {
  if (!taxFormOnFile) return { ok: false as const, reason: 'W-9 first' };
  if (availableCents < CASH_OUT_MIN_CENTS) return { ok: false as const, reason: '$100 minimum' };
  return { ok: true as const };
}

export const formatUSD = (cents: number, opts: { cents?: boolean } = {}) => {
  const dollars = cents / 100;
  const showCents = opts.cents ?? dollars % 1 !== 0;
  return (dollars < 0 ? '-' : '') + '$' + Math.abs(dollars).toLocaleString('en-US', { minimumFractionDigits: showCents ? 2 : 0, maximumFractionDigits: showCents ? 2 : 0 });
};
