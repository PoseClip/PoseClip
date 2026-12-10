import React, { useState } from 'react';
import { View } from 'react-native';
import { Href, useLocalSearchParams, useRouter } from 'expo-router';
import { Screen, ScreenScroll, Header, ScreenTitle, Button, ButtonRow, Press, Skeleton, EmptyState, ErrorState } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label, Display } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { COLLAB_CREATOR_SHARE, CREATOR_SHARE_OF_FEE, formatUSD } from '@/lib/rules/fees';
import { ADULT_AGE, ATTRIBUTION_DAYS } from '@/lib/rules/account';
import { InlineLink } from '@/components/help';
import { useListLoad } from '@/components/profile';
import { BarChart, PeriodTabs, minus, pct } from '@/components/money';

/**
 * CreatorEarnings (design/CreatorEarnings.dc.html) · "Creator credit".
 * Available / pending credit, how credit is earned (links: Top creators → /CreatorPayTerms,
 * tax information → /TaxInfo, under 18? → /AdultOnly), shortcuts (→ /PayoutTimeline, /FitScore,
 * /Collabs, /CashOut, /Main "Spend in shop"), and "From your looks": a period filter, a bar per
 * look and the per-look attribution rows (looks → /Angles, cash-outs → /Wallet). Back → /Profile.
 *
 * The period chips and bar chart are additions to the design (the design shows "This month"
 * only); "This month" is the default and its rows are the design's.
 *
 * Search params (previews): `state=loading|empty|error` for the "From your looks" list.
 */

const PERIODS = ['This month', 'Last month', 'Last 90 days'] as const;
type Period = (typeof PERIODS)[number];

interface Credit {
  name: string;
  /** Short name for the bar chart. */
  short?: string;
  meta: string;
  cents: number;
  bg: string;
  href: Href;
}

const DATA: Record<Period, Credit[]> = {
  'This month': [
    { name: 'Look 01 · Cream Tailoring', short: 'Look 01', meta: '14 sales · blazer, trouser', cents: 62_000, bg: '#CBCBC7', href: '/Angles' },
    { name: 'Look 07 · Brown on brown', short: 'Look 07', meta: '6 sales · loafer', cents: 19_500, bg: '#D6D1C8', href: '/Angles' },
    { name: 'Look 12 · Black column', short: 'Look 12', meta: '3 sales · knit tank', cents: 5_000, bg: '#EDEDEA', href: '/Angles' },
    { name: 'Cashed out to Visa \u2022 4821', meta: 'Nov 15', cents: -12_000, bg: '#F2F1EE', href: '/Wallet' },
  ],
  'Last month': [
    { name: 'Look 01 · Cream Tailoring', short: 'Look 01', meta: '9 sales · blazer', cents: 41_000, bg: '#CBCBC7', href: '/Angles' },
    { name: 'Look 04 · Linen weekend', short: 'Look 04', meta: '4 sales · linen shirt', cents: 9_600, bg: '#E4DDCD', href: '/Angles' },
  ],
  'Last 90 days': [
    { name: 'Look 01 · Cream Tailoring', short: 'Look 01', meta: '31 sales · blazer, trouser', cents: 138_000, bg: '#CBCBC7', href: '/Angles' },
    { name: 'Look 07 · Brown on brown', short: 'Look 07', meta: '6 sales · loafer', cents: 19_500, bg: '#D6D1C8', href: '/Angles' },
    { name: 'Look 04 · Linen weekend', short: 'Look 04', meta: '4 sales · linen shirt', cents: 9_600, bg: '#E4DDCD', href: '/Angles' },
    { name: 'Look 12 · Black column', short: 'Look 12', meta: '3 sales · knit tank', cents: 5_000, bg: '#EDEDEA', href: '/Angles' },
    { name: 'Cashed out to Visa \u2022 4821', meta: 'Nov 15', cents: -12_000, bg: '#F2F1EE', href: '/Wallet' },
  ],
};

const AVAILABLE_CENTS = 62_000;
const PENDING_CENTS = 18_400;
const RELEASED_TODAY_CENTS = 8_450;

export default function CreatorEarningsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ state?: string }>();
  const [period, setPeriod] = useState<Period>('This month');
  const rows = DATA[period];
  const { status, retry } = useListLoad(rows.length, params.state, 600);
  const bars = rows.filter((r) => r.cents > 0 && r.short).map((r) => ({ label: r.short ?? r.name, cents: r.cents }));

  return (
    <Screen>
      <Header backHref="/Profile" />
      <ScreenScroll>
        <Rise>
          <ScreenTitle title="Creator credit" />
          <View style={{ margin: 16, borderWidth: 1, borderColor: color.ink, flexDirection: 'row' }}>
            <View accessible style={{ flex: 1, padding: 14, borderRightWidth: 1, borderRightColor: color.ink, gap: 2 }}>
              <Label color={color.sub}>Available</Label>
              <Text size={30} weight={300}>
                {formatUSD(AVAILABLE_CENTS)}
              </Text>
            </View>
            <View accessible style={{ flex: 1, padding: 14, gap: 2 }}>
              <Label color={color.sub}>Pending</Label>
              <Text size={30} weight={300}>
                {formatUSD(PENDING_CENTS)}
              </Text>
              <Text size={11} color={color.sub}>
                Clears after the return window
              </Text>
            </View>
          </View>
          <Text size={13} lineHeight={1.5} color={color.body} style={{ marginHorizontal: 16, marginBottom: 12 }}>
            {`You earn credit when people buy pieces you tagged in your looks. On Seller Hub designers you get ${pct(CREATOR_SHARE_OF_FEE)} of a sale your look drove. On big-brand partner stores you keep ${pct(COLLAB_CREATOR_SHARE)} of the brand’s commission, after returns. It counts when someone buys within ${ATTRIBUTION_DAYS} days of viewing your look. Paid per order, the day its return window closes (instant to a debit card for `}
            <InlineLink size={13} onPress={() => router.push('/CreatorPayTerms')}>
              Top creators
            </InlineLink>
            {') once your '}
            <InlineLink size={13} onPress={() => router.push('/TaxInfo')}>
              tax information
            </InlineLink>
            {` is on file. Earning credit is for account holders ${ADULT_AGE} or older (`}
            <InlineLink size={13} onPress={() => router.push('/AdultOnly')}>
              {`under ${ADULT_AGE}?`}
            </InlineLink>
            {').'}
          </Text>
          <View style={{ paddingHorizontal: 16, gap: 8 }}>
            <Button title={`${formatUSD(RELEASED_TODAY_CENTS)} released today · see orders`} variant="outline" href="/PayoutTimeline" style={{ height: 50 }} />
            <Button title="Fit Score 80 · Great" variant="outline" href="/FitScore" style={{ height: 50, borderWidth: 0, backgroundColor: color.surface }} />
            <Button title="Paid collabs & gifts · 3 open" variant="outline" href="/Collabs" style={{ height: 50 }} />
            <ButtonRow>
              <Button title={`Cash out ${formatUSD(AVAILABLE_CENTS)}`} href="/CashOut" style={{ height: 50 }} />
              <Button title="Spend in shop" variant="outline" onPress={() => router.navigate('/Main')} style={{ height: 50 }} />
            </ButtonRow>
          </View>
          <View style={{ marginTop: 20, marginHorizontal: 16, paddingBottom: 6, borderBottomWidth: 1, borderBottomColor: color.ink, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <Display size={24} accessibilityRole="header">
              From your looks
            </Display>
            <Label color={color.sub}>{period}</Label>
          </View>
          <PeriodTabs periods={PERIODS} value={period} onChange={setPeriod} accessibilityLabel="Earnings period" style={{ marginHorizontal: 16, marginTop: 12 }} />
          <View style={{ paddingHorizontal: 16, paddingBottom: 28 }}>
            {status === 'loading' ? (
              <View style={{ gap: 12, paddingTop: 16 }}>
                <Skeleton height={120} />
                {[0, 1, 2].map((i) => (
                  <Skeleton key={i} height={60} />
                ))}
              </View>
            ) : status === 'error' ? (
              <ErrorState what="your credit" onRetry={retry} style={{ paddingVertical: 32 }} />
            ) : status === 'empty' ? (
              <EmptyState glyph="◻" title="No credit yet" body={`When someone buys a piece you tagged within ${ATTRIBUTION_DAYS} days of viewing your look, it shows up here.`} style={{ paddingVertical: 32 }} />
            ) : (
              <>
                {bars.length ? <BarChart data={bars} height={88} accessibilityLabel={`Credit by look, ${period.toLowerCase()}`} style={{ paddingTop: 16, paddingBottom: 8 }} /> : null}
                {rows.map((r) => (
                  <Press
                    key={r.name + r.meta}
                    accessibilityRole="link"
                    accessibilityLabel={`${r.name}, ${r.meta}, ${r.cents < 0 ? minus(r.cents, {}) : formatUSD(r.cents)}`}
                    onPress={() => router.push(r.href)}
                    pressScale={0.99}
                    style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 76, borderBottomWidth: 1, borderBottomColor: color.line }}
                  >
                    <View style={{ width: 48, height: 60, backgroundColor: r.bg }} />
                    <View style={{ flex: 1, gap: 2 }}>
                      <Text size={15}>{r.name}</Text>
                      <Text size={12} color={color.sub}>
                        {r.meta}
                      </Text>
                    </View>
                    <Text size={15}>{r.cents < 0 ? minus(r.cents, {}) : formatUSD(r.cents)}</Text>
                  </Press>
                ))}
              </>
            )}
          </View>
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
