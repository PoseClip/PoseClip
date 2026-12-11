import {
  CARD_PROCESSING_FIXED_CENTS,
  CARD_PROCESSING_RATE,
  CREATOR_SHARE_OF_FEE,
  NEW_SELLER_HOLD_DAYS,
  NEW_SELLER_HOLD_RATE,
  NEW_SELLER_PERIOD_DAYS,
  PRO_MONTHLY_CENTS,
  SELLER_HUB_FEE,
  formatUSD,
  splitSellerHubSale,
} from '@/lib/rules/fees';

/** 0.029 → "2.9%", 0.2 → "20%" (no float noise). */
export const pct = (rate: number) => `${Math.round(rate * 1000) / 10}%`;

/** Fee copy pieces for seller screens, all derived from src/lib/rules/fees.ts. */
export const sellerFees = {
  hubFee: pct(SELLER_HUB_FEE),
  creatorShare: pct(CREATOR_SHARE_OF_FEE),
  /** "2.9% + 30¢" */
  cardProcessing: `${pct(CARD_PROCESSING_RATE)} + ${CARD_PROCESSING_FIXED_CENTS}¢`,
  proMonthly: formatUSD(PRO_MONTHLY_CENTS),
  holdRate: pct(NEW_SELLER_HOLD_RATE),
  holdDays: NEW_SELLER_HOLD_DAYS,
  newSellerDays: NEW_SELLER_PERIOD_DAYS,
};

/** "On a $100 sale, you keep $76.80": a creator-driven sale after the hub fee and card processing. */
export function keepOnSale(saleCents: number) {
  const s = splitSellerHubSale(saleCents, { creatorDrove: true });
  return { sale: formatUSD(saleCents), keep: formatUSD(s.designerNetCents, { cents: true }) };
}
