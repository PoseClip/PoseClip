import { splitSellerHubSale, cardProcessing, splitCollab, creatorShareForReturnRate, newSellerHold, creatorPayReleaseDate, canCashOut, formatUSD, PRO_MONTHLY_CENTS, PRO_YEARLY_CENTS } from '../fees';

describe('Seller Hub fee: flat 20%', () => {
  test('creator drove the sale: 10% creator, 10% POSECLIP', () => {
    const s = splitSellerHubSale(10000, { creatorDrove: true });
    expect(s.feeCents).toBe(2000);
    expect(s.creatorCents).toBe(1000);
    expect(s.poseclipCents).toBe(1000);
  });
  test('no creator: POSECLIP keeps the full 20%', () => {
    const s = splitSellerHubSale(10000, { creatorDrove: false });
    expect(s.feeCents).toBe(2000);
    expect(s.creatorCents).toBe(0);
    expect(s.poseclipCents).toBe(2000);
  });
  test('card processing 2.9% + 30¢ is charged on top to the designer', () => {
    expect(cardProcessing(10000)).toBe(320);
    expect(cardProcessing(0)).toBe(0);
    const s = splitSellerHubSale(10000, { creatorDrove: true });
    expect(s.cardProcessingCents).toBe(320);
    expect(s.designerNetCents).toBe(10000 - 2000 - 320);
  });
  test('founding brand: POSECLIP’s 10% waived, creator still paid', () => {
    const s = splitSellerHubSale(10000, { creatorDrove: true, foundingWaiver: true });
    expect(s.creatorCents).toBe(1000);
    expect(s.poseclipCents).toBe(0);
    const n = splitSellerHubSale(10000, { creatorDrove: false, foundingWaiver: true });
    expect(n.poseclipCents).toBe(1000);
  });
  test('fit-verified tier: brand pays 25%', () => {
    const s = splitSellerHubSale(10000, { creatorDrove: true, fitVerified: true });
    expect(s.feeCents).toBe(2500);
    expect(s.creatorCents).toBe(1000);
    expect(s.poseclipCents).toBe(1500);
  });
  test('rejects bad input', () => {
    expect(() => splitSellerHubSale(-1, { creatorDrove: false })).toThrow(RangeError);
    expect(() => splitSellerHubSale(10.5, { creatorDrove: false })).toThrow(RangeError);
  });
});

describe('Collabs and brand deals: creators 85%', () => {
  test('default split', () => {
    const s = splitCollab(20000);
    expect(s.creatorCents).toBe(17000);
    expect(s.poseclipCents).toBe(3000);
  });
  test('Fit Score can raise the split to 90% but never beyond', () => {
    expect(splitCollab(10000, 0.95).creatorShare).toBe(0.9);
    expect(splitCollab(10000, 0.5).creatorShare).toBe(0.85);
    expect(creatorShareForReturnRate(0)).toBe(0.9);
    expect(creatorShareForReturnRate(0.1)).toBe(0.875);
    expect(creatorShareForReturnRate(0.5)).toBe(0.85);
  });
});

describe('Payouts', () => {
  test('new sellers hold 10% for 30 days during the first 30 days', () => {
    expect(newSellerHold(10000, 5)).toEqual({ heldCents: 1000, releasedCents: 9000, releaseAfterDays: 30 });
    expect(newSellerHold(10000, 30)).toEqual({ heldCents: 0, releasedCents: 10000, releaseAfterDays: 0 });
  });
  test('creator pay releases when the return window closes (14–30 days)', () => {
    const d = new Date('2026-01-01T00:00:00Z');
    expect(creatorPayReleaseDate(d, 14).toISOString()).toBe('2026-01-15T00:00:00.000Z');
    expect(creatorPayReleaseDate(d, 45).toISOString()).toBe('2026-01-31T00:00:00.000Z');
    expect(creatorPayReleaseDate(d, 3).toISOString()).toBe('2026-01-15T00:00:00.000Z');
  });
  test('cash-out needs a W-9 and $100', () => {
    expect(canCashOut(5000, true)).toEqual({ ok: false, reason: '$100 minimum' });
    expect(canCashOut(50000, false)).toEqual({ ok: false, reason: 'W-9 first' });
    expect(canCashOut(10000, true)).toEqual({ ok: true });
  });
  test('Pro pricing', () => {
    expect(formatUSD(PRO_MONTHLY_CENTS)).toBe('$29');
    expect(formatUSD(PRO_YEARLY_CENTS)).toBe('$290');
    expect(formatUSD(52050)).toBe('$520.50');
    expect(formatUSD(-320)).toBe('-$3.20');
  });
});
