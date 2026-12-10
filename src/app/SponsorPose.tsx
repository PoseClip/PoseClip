import React, { useState } from 'react';
import { View } from 'react-native';
import { Screen, ScreenScroll, Header } from '@/ui';
import { Rise } from '@/motion';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { formatUSD } from '@/lib/rules';
import { HubTitle, SectionLabel, OptionPills, SummaryBox, PerkList, FinePrint, CtaBar, CtaButton, useCtaBarHeight } from '@/components/protools';

/**
 * Sponsored, fit-matched (design/SponsorPose.dc.html).
 * Brands sponsor a creator's pose or a product listing in filtered search and
 * "people built like me" results: format, shopper preview, creator pose
 * (pose format only), price per click, daily budget, the estimate, and the
 * matching rules. "Start · $X a click" → "In review · live within a day ✓";
 * any change resets it. Switching format resets the bid ($0.90 pose, $0.55 product).
 * No search params. Back → /Sellers.
 */
const BIDS = [55, 90, 120, 150]; // cents per click
const BUDGETS = [2500, 5000, 10000, 25000]; // cents a day
const POSES = ['@ava.lune · 5′6″ · 28', '@mara.s · 5′5″ · 30', '@r.okafor · 6′2″ · 34'];

export default function SponsorPoseScreen() {
  const barH = useCtaBarHeight();
  const [fmt, setFmt] = useState(0);
  const [pose, setPose] = useState(0);
  const [bid, setBid] = useState(1);
  const [bud, setBud] = useState(1);
  const [done, setDone] = useState(false);
  const b = BIDS[bid];
  const d = BUDGETS[bud];
  const change = (set: (i: number) => void) => (i: number) => {
    set(i);
    setDone(false);
  };

  return (
    <Screen>
      <Header backHref="/Sellers" />
      <ScreenScroll bottomBar={barH}>
        <Rise>
          <HubTitle
            pill
            eyebrow="Brands · fit-matched"
            title="Sponsored, fit-matched"
            titleSize={34}
            body="Pay per click to place a creator’s pose or your product in search and “people built like me” results, matched to the size, fit and build filters a shopper has on right now."
          />
          <SectionLabel>Format</SectionLabel>
          <OptionPills
            accessibilityLabel="Format"
            columns={2}
            outline="ink"
            options={['Creator pose', 'Product listing']}
            value={fmt}
            onChange={(i) => {
              setFmt(i);
              setBid(i ? 0 : 1);
              setDone(false);
            }}
            style={{ marginHorizontal: 16 }}
          />
          <SectionLabel>How it shows to a shopper</SectionLabel>
          <View accessibilityLiveRegion="polite" style={{ marginHorizontal: 16, padding: 14, borderRadius: 14, backgroundColor: color.surface, gap: 8 }}>
            <View style={{ alignSelf: 'flex-start', height: 20, paddingHorizontal: 8, borderRadius: 10, borderWidth: 1, borderColor: color.oxblood, justifyContent: 'center' }}>
              <Label letterSpacing={1} color={color.oxblood}>
                Sponsored · matches your filters
              </Label>
            </View>
            <Text size={15}>{fmt ? 'Pleated wool trouser · $290' : '@ava.lune · Pleated wool trouser'}</Text>
            <Text size={13} color={color.sub}>
              {fmt ? 'Size 28 in stock · matches your size 28 filter' : '5′6″ · wore 28 · true to size'}
            </Text>
          </View>
          {fmt === 0 ? (
            <View>
              <SectionLabel>Creator pose</SectionLabel>
              <OptionPills accessibilityLabel="Creator pose" outline="ink" height={40} options={POSES} value={pose} onChange={change(setPose)} style={{ marginHorizontal: 16, columnGap: 6 }} />
            </View>
          ) : null}
          <SectionLabel>Price per click</SectionLabel>
          <OptionPills accessibilityLabel="Price per click" columns={4} outline="ink" options={BIDS.map((c) => formatUSD(c))} value={bid} onChange={change(setBid)} style={{ marginHorizontal: 16 }} />
          <SectionLabel>Daily budget</SectionLabel>
          <OptionPills accessibilityLabel="Daily budget" columns={4} outline="ink" options={BUDGETS.map((c) => formatUSD(c))} value={bud} onChange={change(setBud)} style={{ marginHorizontal: 16, marginBottom: 6 }} />
          <SummaryBox
            lines={[
              { k: 'Clicks a day, about', v: String(Math.floor(d / b)) },
              { k: 'Shown in', v: 'Matching filtered results' },
              { k: 'Spend a day, at most', v: formatUSD(d), weight: 600 },
            ]}
          />
          <SectionLabel>When it shows</SectionLabel>
          <PerkList
            perks={[
              { icon: '✓', t: 'Only in the size they filtered for', b: 'If the trouser isn’t in stock in that size, the pose doesn’t show.' },
              { icon: '≈', t: 'Only in matching “built like me” results', b: 'Shows when a shopper’s active filter is within 2 inches of the creator’s height and the same size.' },
              { icon: '1', t: 'One sponsored item per results page', b: 'Always labeled, in search and people-built-like-me results, never above the shopper’s own Fit Twins.' },
            ]}
          />
          <FinePrint>
            Matching uses only the filters a shopper picks while browsing, never their saved fit profile or past activity. Labeled “Sponsored” every time. Brands never receive any shopper’s fit data or identity; reports show totals only, like “shown to 4,200 shoppers in petite sizes.”
          </FinePrint>
        </Rise>
      </ScreenScroll>
      <CtaBar>
        <CtaButton tone={done ? 'done' : 'ink'} title={done ? 'In review · live within a day ✓' : `Start · ${formatUSD(b)} a click`} onPress={() => setDone(true)} />
      </CtaBar>
    </Screen>
  );
}
