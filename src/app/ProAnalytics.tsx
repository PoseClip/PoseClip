import React, { useState } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Screen, ScreenScroll, Header, Button, Skeleton, EmptyState, ErrorState } from '@/ui';
import { Rise } from '@/motion';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { useListLoad } from '@/components/profile';
import { ProLocked, ProTag, HubTitle, OptionPills, MetricRow, BarChart, ShareBar } from '@/components/protools';

/**
 * What sells · Pro analytics (design/ProAnalytics.dc.html).
 * Per piece (loafer / slingback): the looks that drove sales (each → /Angles),
 * the last angle watched before buying as a bar chart (top angle in oxblood),
 * a tip with "Ask taggers for that angle", and where buyers came from.
 * Free sellers see the same sample under a locked banner (ProLocked) that links to '/ProPlans'.
 *
 * Search params:
 *  - plan = Free | Pro  (design default Pro: no banner unless ?plan=Free)
 *  - state = loading | empty | error  (preview the looks list states)
 * Back → /Sellers.
 */
const ANG = ['Front', 'Walk', 'Sit', '3/4', 'Back', 'Detail'];

type Look = [by: string, views: string, sales: string, amt: string, tone: string];
const DATA: Record<'loafer' | 'sling', { label: string; looks: Look[]; rest: string; n: string; angles: number[]; tipHead: string; tip: string }> = {
  loafer: {
    label: 'Square-toe loafer',
    looks: [
      ['@noor.wears', '1,920', '3', '$975', '#CBCBC7'],
      ['@ava.lune', '1,310', '2', '$650', '#D6D1C8'],
      ['@kofi.m', '880', '1', '$325', '#EDEDEA'],
    ],
    rest: '11 more looks, no sales yet.',
    n: '14 looks',
    angles: [18, 34, 9, 12, 5, 22],
    tipHead: 'Walk sells this loafer.',
    tip: 'Looks with a walk clip turned into sales 2.1× more often. Ask the creators who tagged it to add one.',
  },
  sling: {
    label: 'Slingback',
    looks: [
      ['@ava.lune', '1,040', '2', '$520', '#D6D1C8'],
      ['@mira.s', '610', '1', '$260', '#CBCBC7'],
    ],
    rest: '6 more looks, no sales yet.',
    n: '8 looks',
    angles: [20, 12, 6, 16, 28, 18],
    tipHead: 'Back sells the slingback.',
    tip: 'The strap only shows from behind. Ask creators to include the back angle.',
  },
};
const PIECES = Object.keys(DATA) as (keyof typeof DATA)[];

export default function ProAnalyticsScreen() {
  const params = useLocalSearchParams<{ plan?: string; state?: string }>();
  const planParam = Array.isArray(params.plan) ? params.plan[0] : params.plan;
  const locked = (planParam ?? 'Pro') === 'Free';
  const [piece, setPiece] = useState<keyof typeof DATA>('loafer');
  const [asked, setAsked] = useState<Partial<Record<keyof typeof DATA, boolean>>>({});
  const d = DATA[piece];
  const { status, retry } = useListLoad(d.looks.length, params.state, 600);

  return (
    <Screen>
      <Header backHref="/Sellers" />
      <ScreenScroll>
        <Rise>
          <HubTitle eyebrow="Last 7 days" eyebrowRight={<ProTag />} title="What sells" style={{ paddingBottom: 10 }} />
          {locked ? <ProLocked message="Analytics are part of Pro. You’re seeing a sample." /> : null}
          <OptionPills
            accessibilityLabel="Piece"
            options={PIECES.map((p) => DATA[p].label)}
            value={PIECES.indexOf(piece)}
            onChange={(i) => setPiece(PIECES[i])}
            height={40}
            style={{ paddingHorizontal: 16, paddingTop: 0, paddingBottom: 14, columnGap: 6 }}
          />

          <View accessibilityLabel="Looks that drove sales" style={{ padding: 16, borderTopWidth: 1, borderTopColor: color.ink }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Label color={color.sub} accessibilityRole="header">
                Looks that drove sales
              </Label>
              <Text size={12} color={color.sub}>
                {d.n}
              </Text>
            </View>
            {status === 'loading' ? (
              <View style={{ gap: 8, paddingTop: 8 }}>
                {[0, 1, 2].map((i) => (
                  <Skeleton key={i} height={44} />
                ))}
              </View>
            ) : status === 'error' ? (
              <ErrorState what="sales" onRetry={retry} style={{ paddingVertical: 24 }} />
            ) : status === 'empty' ? (
              <EmptyState glyph="◻" title="No sales yet" body="When a look that tags this piece sells it, you’ll see it here." style={{ paddingVertical: 24 }} />
            ) : (
              <>
                {d.looks.map(([by, views, sales, amt, tone]) => (
                  <MetricRow
                    key={by}
                    href="/Angles"
                    tone={tone}
                    title={`Look by ${by}`}
                    detail={`${views} views · ${((Number(sales) / Number(views.replace(',', ''))) * 100).toFixed(2)}% bought`}
                    value={`${sales} ${sales === '1' ? 'sale' : 'sales'}`}
                    valueDetail={amt}
                  />
                ))}
                <Text size={13} color={color.sub} style={{ paddingTop: 10 }}>
                  {d.rest}
                </Text>
              </>
            )}
          </View>

          <View accessibilityLabel="Angles that sell" style={{ padding: 16, borderTopWidth: 1, borderTopColor: color.ink }}>
            <Label color={color.sub} accessibilityRole="header">
              Last angle watched before buying
            </Label>
            <BarChart bars={ANG.map((name, i) => ({ name, pct: d.angles[i] }))} style={{ marginTop: 10 }} />
            <View style={{ marginTop: 14, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 14, backgroundColor: color.surface }}>
              <Text size={14} lineHeight={1.45}>
                <Text size={14} weight={500}>
                  {d.tipHead}
                </Text>{' '}
                {d.tip}
              </Text>
            </View>
            <Button
              size="m"
              variant="outline"
              style={{ marginTop: 10 }}
              title={asked[piece] ? `Asked ${d.n.replace(' looks', '')} creators ✓` : 'Ask taggers for that angle'}
              onPress={() => setAsked((a) => ({ ...a, [piece]: true }))}
            />
          </View>

          <View accessibilityLabel="Where buyers came from" style={{ padding: 16, borderTopWidth: 1, borderTopColor: color.ink }}>
            <Label color={color.sub} accessibilityRole="header">
              Where buyers came from
            </Label>
            <ShareBar
              shares={[
                { label: 'Feed looks', pct: 48, fill: color.ink },
                { label: 'Storefront', pct: 22, fill: color.oxblood },
                { label: 'Drops', pct: 18, fill: color.warning },
                { label: 'Search', pct: 12, fill: color.stone },
              ]}
            />
          </View>
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
