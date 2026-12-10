import React from 'react';
import { StyleSheet, View } from 'react-native';
import { BlurView } from 'expo-blur';
import { useLocalSearchParams } from 'expo-router';
import { Screen, ScreenScroll, Header, Skeleton, ErrorState, EmptyState } from '@/ui';
import { Rise } from '@/motion';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { PRO_TRIAL_DAYS } from '@/lib/rules';
import { useListLoad } from '@/components/profile';
import { HubTitle, ProTag, StatGrid, MetricRow, ColumnChart, CtaButton } from '@/components/protools';

/**
 * Insights · Free plan weekly summary (design/ProInsights.dc.html).
 * Four KPIs for the week, the seller's pieces with tags and sales, then the
 * Pro upsell card with a blurred preview of which looks drove sales;
 * "See it with Pro · 14 days free" → /ProPlans. Back → /Sellers.
 *
 * Search params: state = loading | empty | error (preview the pieces list states).
 */
const KPIS = [
  { label: 'New tags', value: '26' },
  { label: 'Look views', value: '8,420' },
  { label: 'Orders', value: '11' },
  { label: 'Sales', value: '$3,240' },
];
const PIECES: [name: string, looks: number, sales: string, sold: number][] = [
  ['Square-toe loafer', 14, '$1,950', 6],
  ['Slingback', 8, '$780', 3],
  ['Penny loafer', 4, '$510', 2],
];

export default function ProInsightsScreen() {
  const { state } = useLocalSearchParams<{ state?: string }>();
  const { status, retry } = useListLoad(PIECES.length, state, 600);

  return (
    <Screen>
      <Header backHref="/Sellers" />
      <ScreenScroll>
        <Rise>
          <HubTitle eyebrow="This week · Free plan" title="Insights" />
          <StatGrid stats={KPIS} />

          <View accessibilityLabel="Pieces" style={{ paddingTop: 16, paddingHorizontal: 16 }}>
            <Label color={color.sub} accessibilityRole="header">
              Your pieces this week
            </Label>
            {status === 'loading' ? (
              <View style={{ gap: 8, paddingTop: 8 }}>
                {[0, 1, 2].map((i) => (
                  <Skeleton key={i} height={44} />
                ))}
              </View>
            ) : status === 'error' ? (
              <ErrorState what="your pieces" onRetry={retry} style={{ paddingVertical: 24 }} />
            ) : status === 'empty' ? (
              <EmptyState glyph="◻" title="No pieces yet" body="Pieces you list in your Seller hub show here with their tags and sales." style={{ paddingVertical: 24 }} />
            ) : (
              PIECES.map(([name, looks, sales, sold]) => <MetricRow key={name} title={name} detail={`Tagged in ${looks} looks`} value={sales} valueDetail={`${sold} sold`} />)
            )}
          </View>

          <View accessibilityLabel="Unlock with Pro" style={{ marginVertical: 18, marginHorizontal: 16, padding: 16, borderRadius: 18, borderWidth: 1.5, borderColor: color.oxblood }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <ProTag />
              <Label color={color.oxblood}>See what sold it</Label>
            </View>
            <Text size={18} lineHeight={1.35} style={{ marginTop: 10, marginBottom: 12 }}>
              Your square-toe loafer was tagged in 14 looks this week. See which ones drove sales with Pro.
            </Text>
            <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={{ gap: 8, overflow: 'hidden', borderRadius: 4 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text size={14}>Look by @noor.wears</Text>
                <Text size={14}>3 sales · $975</Text>
              </View>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text size={14}>Look by @ava.lune</Text>
                <Text size={14}>2 sales · $650</Text>
              </View>
              <ColumnChart values={[45, 100, 25, 35, 15, 65]} style={{ marginTop: 4 }} />
              <BlurView intensity={14} tint="light" style={StyleSheet.absoluteFill} />
            </View>
            <Text size={13} lineHeight={1.45} color={color.body} style={{ marginVertical: 12 }}>
              Pro also shows which of the six angles shoppers watched before buying. You’d also get a magazine storefront, a featured drop and 3 promoted looks a month.
            </Text>
            <CtaButton tone="oxblood" title={`See it with Pro · ${PRO_TRIAL_DAYS} days free`} href="/ProPlans" />
          </View>
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
