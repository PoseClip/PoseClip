import React from 'react';
import { View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Screen, ScreenScroll, Header, ScreenTitle, Button, Skeleton, EmptyState, ErrorState } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label, Display } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { CARD_PROCESSING_FIXED_CENTS, CARD_PROCESSING_RATE, CREATOR_SHARE_OF_FEE, POSECLIP_SHARE_OF_FEE, SELLER_HUB_FEE, formatUSD } from '@/lib/rules/fees';
import { ADULT_AGE } from '@/lib/rules/account';
import { useListLoad } from '@/components/profile';
import { FORM_1099_K_CENTS, FORM_1099_K_SALES, HoldNotice, LedgerRow, MoneyHero, cardFeeLabel, longDay, maskAccount, minus, pct, shortDay, usd } from '@/components/money';

/**
 * Payouts (design/Payouts.dc.html). Seller payouts: next Friday payout, the statement
 * (sales → 20% Seller Hub fee incl. 10% to creators → card processing → returns → you get),
 * history from Stripe, Change bank account → /PayoutBank. Back → /Sellers;
 * "Includes 10% to creators" → /CreatorCommission.
 *
 * Search params (previews):
 * - `state=loading|empty|error` — history list states.
 * - `sellerDays=<n>` — days since the seller opened; under 30 shows the new-seller hold
 *   (newSellerHold). Default 120, as in the design (no hold).
 */

const SAMPLE = {
  nextPayout: new Date(2026, 11, 11),
  orders: 9,
  salesCents: 324_000,
  /** Sales a creator's look drove (all of them in the design's sample). */
  creatorDrivenCents: 324_000,
  returnsCents: 3_760,
  account: { bank: 'Chase', last4: '6620' },
  history: [
    { date: new Date(2026, 11, 4), cents: 190_410 },
    { date: new Date(2026, 10, 27), cents: 238_875 },
    { date: new Date(2026, 10, 20), cents: 112_000 },
    { date: new Date(2026, 10, 7), cents: 84_230 },
  ],
};

/** The week's statement from the fee constants (card processing summed per order). */
function statement() {
  const feeCents = Math.round(SAMPLE.salesCents * SELLER_HUB_FEE);
  const creatorCents = Math.round(SAMPLE.creatorDrivenCents * CREATOR_SHARE_OF_FEE);
  const cardCents = Math.round(SAMPLE.salesCents * CARD_PROCESSING_RATE) + SAMPLE.orders * CARD_PROCESSING_FIXED_CENTS;
  const netCents = SAMPLE.salesCents - feeCents - cardCents - SAMPLE.returnsCents;
  return { feeCents, creatorCents, cardCents, netCents };
}

export default function PayoutsScreen() {
  const params = useLocalSearchParams<{ state?: string; sellerDays?: string }>();
  const sellerDays = Number(params.sellerDays ?? 120);
  const { status, retry } = useListLoad(SAMPLE.history.length, params.state, 600);
  const s = statement();
  const bank = maskAccount(SAMPLE.account.bank, SAMPLE.account.last4);

  return (
    <Screen>
      <Header backHref="/Sellers" />
      <ScreenScroll>
        <Rise>
          <ScreenTitle title="Payouts" right={<Label color={color.sub}>Every Friday</Label>} />
          <MoneyHero
            style={{ margin: 16 }}
            eyebrow={`Next payout · ${longDay(SAMPLE.nextPayout)}`}
            amount={usd(s.netCents)}
            line={`From ${SAMPLE.orders} delivered orders · to ${bank}`}
          />
          <HoldNotice payoutCents={s.netCents} sellerAgeDays={Number.isFinite(sellerDays) ? sellerDays : 120} style={{ marginHorizontal: 16, marginBottom: 16, marginTop: -4 }} />
          <View style={{ marginHorizontal: 16, borderWidth: 1, borderColor: color.ink }}>
            <LedgerRow label="Sales" value={usd(SAMPLE.salesCents)} />
            <LedgerRow label={`Seller Hub fee (${pct(SELLER_HUB_FEE)})`} value={minus(s.feeCents)} line={false} padding={{ bottom: 4 }} />
            <LedgerRow sub label={`Includes ${pct(CREATOR_SHARE_OF_FEE)} to creators`} value={usd(s.creatorCents)} href="/CreatorCommission" padding={{ top: 0 }} />
            <LedgerRow label={`Card processing (${cardFeeLabel()})`} value={minus(s.cardCents)} />
            <LedgerRow label="Returns" value={minus(SAMPLE.returnsCents)} />
            <LedgerRow label="You get" value={usd(s.netCents)} weight={500} line={false} />
          </View>
          <Text size={12} color={color.sub} style={{ marginTop: 10, marginHorizontal: 16 }}>
            {`Orders pay out once delivered, only to an account holder ${ADULT_AGE} or older and a bank account in their name. Card processing (${pct(CARD_PROCESSING_RATE)} + ${CARD_PROCESSING_FIXED_CENTS}¢ per order) is charged on top of the ${pct(SELLER_HUB_FEE)} fee. When a creator’s look made the sale, ${pct(CREATOR_SHARE_OF_FEE)} of the sale goes to them and ${pct(POSECLIP_SHARE_OF_FEE)} to POSECLIP; sales found by search keep the full ${pct(SELLER_HUB_FEE)} with POSECLIP.`}
          </Text>
          <View style={{ marginTop: 20, marginHorizontal: 16, paddingBottom: 6, borderBottomWidth: 1, borderBottomColor: color.ink, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <Display size={24} accessibilityRole="header">
              History
            </Display>
            <Label color={color.sub}>Stripe</Label>
          </View>
          <View style={{ paddingHorizontal: 16 }}>
            {status === 'loading' ? (
              <View style={{ gap: 12, paddingTop: 14 }}>
                {[0, 1, 2, 3].map((i) => (
                  <Skeleton key={i} height={28} />
                ))}
              </View>
            ) : status === 'error' ? (
              <ErrorState what="your payouts" onRetry={retry} style={{ paddingVertical: 28 }} />
            ) : status === 'empty' ? (
              <EmptyState glyph="◻" title="No payouts yet" body="Your first payout arrives the Friday after an order is delivered." style={{ paddingVertical: 28 }} />
            ) : (
              SAMPLE.history.map((h) => (
                <View key={h.date.toISOString()} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 52, borderBottomWidth: 1, borderBottomColor: color.line, gap: 12 }}>
                  <Text size={15}>{shortDay(h.date)}</Text>
                  <Text size={15}>{usd(h.cents)}</Text>
                </View>
              ))
            )}
          </View>
          <View style={{ paddingTop: 18, paddingHorizontal: 16, paddingBottom: 28, gap: 8 }}>
            <Button title="Change bank account" variant="outline" href="/PayoutBank" />
            <Text size={12} color={color.sub} align="center">
              {`Sales tax is collected and paid by POSECLIP, so it isn’t in your sales. If you pass ${formatUSD(FORM_1099_K_CENTS)} and ${FORM_1099_K_SALES} sales in a year, your Form 1099-K appears here by January 31 (some states use lower limits).`}
            </Text>
          </View>
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
