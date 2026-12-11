import {
  CARD_PROCESSING_FIXED_CENTS,
  CARD_PROCESSING_RATE,
  CREATOR_SHARE_OF_FEE,
  FOUNDING_BRAND_WAIVER_DAYS,
  POSECLIP_SHARE_OF_FEE,
  PRO_MONTHLY_CENTS,
  PRO_TRIAL_DAYS,
  PRO_YEARLY_CENTS,
  SELLER_HUB_FEE,
  formatUSD,
  splitSellerHubSale,
} from '@/lib/rules/fees';

/**
 * Seller Hub Pro copy helpers. Every price, rate and day count comes from
 * src/lib/rules/fees.ts so the screens never retype $29, $290, 14 or 20%.
 */

export type Cycle = 'monthly' | 'yearly';

/** "$29" or "$290". */
export const proPrice = (cycle: Cycle) => formatUSD(cycle === 'yearly' ? PRO_YEARLY_CENTS : PRO_MONTHLY_CENTS);
/** "a month" or "a year". */
export const proPer = (cycle: Cycle) => (cycle === 'yearly' ? 'a year' : 'a month');
/** The yearly price spread over 12 months, in cents ($24.17). */
export const PRO_YEARLY_PER_MONTH_CENTS = Math.round(PRO_YEARLY_CENTS / 12);
/** What Pro costs a month on the chosen cycle, in cents. */
export const proMonthlyCost = (cycle: Cycle) => (cycle === 'yearly' ? PRO_YEARLY_PER_MONTH_CENTS : PRO_MONTHLY_CENTS);
/**
 * The design's toggle label. The design rounds the saving to $50
 * (12 × $29 − $290 is $58); kept word for word from the approved design.
 */
export const YEARLY_TOGGLE_LABEL = 'Yearly · save $50';
export const CYCLE_OPTIONS: { id: Cycle; label: string }[] = [
  { id: 'monthly', label: 'Monthly' },
  { id: 'yearly', label: YEARLY_TOGGLE_LABEL },
];

/** "20%" from 0.2. */
export const pct = (rate: number) => `${Math.round(rate * 1000) / 10}%`;
/** "2.9% + 30¢". */
export const CARD_PROCESSING_LABEL = `${pct(CARD_PROCESSING_RATE)} + ${CARD_PROCESSING_FIXED_CENTS}¢`;
export const FEE_LABEL = pct(SELLER_HUB_FEE);
export const CREATOR_FEE_LABEL = pct(CREATOR_SHARE_OF_FEE);
export const POSECLIP_FEE_LABEL = pct(POSECLIP_SHARE_OF_FEE);
export const TRIAL_DAYS = PRO_TRIAL_DAYS;

/** Founding brands' fee while POSECLIP's share is waived (from splitSellerHubSale's foundingWaiver). */
const waived = splitSellerHubSale(10000, { creatorDrove: false, foundingWaiver: true });
export const FOUNDING_FEE_LABEL = pct(waived.feeCents / waived.saleCents);
/** "10% for 90 days, then 20%". */
export const FOUNDING_FEE_LINE = `${FOUNDING_FEE_LABEL} for ${FOUNDING_BRAND_WAIVER_DAYS} days, then ${FEE_LABEL}`;
export const FOUNDING_WAIVER_DAYS = FOUNDING_BRAND_WAIVER_DAYS;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
/** "Dec 16, 2026" (or "Dec 13" without the year). */
export const formatDay = (d: Date, withYear = true) => `${MONTHS[d.getMonth()]} ${d.getDate()}${withYear ? `, ${d.getFullYear()}` : ''}`;
export const addDays = (d: Date, days: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + days);
export const addMonths = (d: Date, months: number) => new Date(d.getFullYear(), d.getMonth() + months, d.getDate());
/** The day a free trial started today ends. */
export const trialEnds = (from = new Date()) => addDays(from, PRO_TRIAL_DAYS);

/** poseclip.com, overridable for staging with EXPO_PUBLIC_WEB_BASE_URL. */
export const WEB_BASE_URL = process.env.EXPO_PUBLIC_WEB_BASE_URL ?? 'https://poseclip.com';
/** The Stripe checkout page on poseclip.com (Pro is never bought through the App Store). */
export const proCheckoutUrl = (params: Record<string, string>) => {
  const qs = Object.entries(params)
    .filter(([, v]) => v !== '')
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join('&');
  return `${WEB_BASE_URL}/pro/checkout${qs ? `?${qs}` : ''}`;
};

/** The design's take-home estimate assumes an average order of $90 (for the 30¢ per-order part). */
export const AVERAGE_ORDER_CENTS = 9000;

/** What a seller keeps from a month of sales, after the Seller Hub fee, card processing and (optionally) Pro. */
export function takeHome(salesCents: number, pro: boolean, cycle: Cycle) {
  const split = splitSellerHubSale(salesCents, { creatorDrove: false });
  const orders = Math.round(salesCents / AVERAGE_ORDER_CENTS);
  const card = Math.round(salesCents * CARD_PROCESSING_RATE) + orders * CARD_PROCESSING_FIXED_CENTS;
  const net = salesCents - split.feeCents - card - (pro ? proMonthlyCost(cycle) : 0);
  return { feeCents: split.feeCents, netCents: Math.max(0, net) };
}
