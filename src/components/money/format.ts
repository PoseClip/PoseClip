import { CARD_PROCESSING_FIXED_CENTS, CARD_PROCESSING_RATE, formatUSD } from '@/lib/rules/fees';

/** A rate as copy: 0.2 → "20%", 0.029 → "2.9%", 0.015 → "1.5%". */
export const pct = (rate: number) => `${Math.round(rate * 1000) / 10}%`;

/** "2.9% + 30¢", from the fee constants. */
export const cardFeeLabel = () => `${pct(CARD_PROCESSING_RATE)} + ${CARD_PROCESSING_FIXED_CENTS}¢`;

/** Ledger amounts always show cents ("$1,120.00"). */
export const usd = (cents: number) => formatUSD(cents, { cents: true });

/** A deduction with the design's true minus sign: "−$648.00". */
export const minus = (cents: number, opts: { cents?: boolean } = { cents: true }) => `−${formatUSD(Math.abs(cents), opts)}`;

/** "Friday, Dec 11". */
export const longDay = (d: Date) => d.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });

/** "Dec 4". */
export const shortDay = (d: Date) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

export const DAY_MS = 86_400_000;

/** Whole days from `from` to `to` (calendar days, rounded). */
export const daysBetween = (from: Date, to: Date) => Math.round((to.getTime() - from.getTime()) / DAY_MS);
