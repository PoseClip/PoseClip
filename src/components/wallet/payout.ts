import { round } from "@/lib/rules/fees";

/**
 * Cash-out numbers from design/CashOut.dc.html that src/lib/rules/fees.ts does not
 * carry yet. Kept here (not retyped in the screen) so they can move into fees.ts
 * together with a server rule.
 */

/** POSECLIP instant payout fee to Apple Pay (Top creators only): 1.5%. */
export const INSTANT_PAYOUT_RATE = 0.015;
/** Apple's Instant Transfer from Apple Cash to a bank: 1.7%, 25¢ minimum, $25 maximum (Apple's fee, quoted). */
export const APPLE_INSTANT_TRANSFER_RATE = 0.017;
export const APPLE_INSTANT_TRANSFER_MIN_CENTS = 25;
export const APPLE_INSTANT_TRANSFER_MAX_CENTS = 2500;
/** Top creator unlock: $10,000 in sales over 90 days. */
export const TOP_CREATOR_SALES_CENTS = 1_000_000;

export const instantPayoutFee = (cents: number) =>
  round(cents * INSTANT_PAYOUT_RATE);
export const appleInstantTransferFee = (cents: number) =>
  Math.min(
    APPLE_INSTANT_TRANSFER_MAX_CENTS,
    Math.max(
      APPLE_INSTANT_TRANSFER_MIN_CENTS,
      round(cents * APPLE_INSTANT_TRANSFER_RATE),
    ),
  );
