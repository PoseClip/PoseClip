import React, { useState } from 'react';
import { View } from 'react-native';
import { Header, Screen, ScreenScroll } from '@/ui';
import { Rise } from '@/motion';
import { Display, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { FIT_CASTING_FEE, formatUSD } from '@/lib/rules/fees';
import { CheckPill, CtaBar, DiscList, Eyebrow, FitSectionLabel, InfoCard, OptionGroup, OptionPill, SummaryCard, useCtaBarHeight } from '@/components/drops';

/**
 * Fit Casting (design/FitCasting.dc.html), a brand tool in the Seller hub.
 * Tick the builds to cast (checkboxes, with how many creators match), pick a fee per
 * clip, see the split (creators 75%, POSECLIP 25%, from fees.ts) and send the casting.
 * The CTA reads "Pick at least one build" with nothing ticked, and turns into the
 * outlined "Casting sent · creators reply in 48 h ✓" once sent; any change re-arms it.
 * Back → /Sellers. No search params.
 */
const BUILDS: [string, number][] = [
  ['5′2″ · size 12', 14],
  ['5′4″ · size 18', 9],
  ['5′7″ · size 8', 22],
  ['5′10″ · size 16', 7],
  ['6′0″ · size 4', 11],
];
const FEES_CENTS = [15000, 25000, 40000];
const pct = (r: number) => `${Math.round(r * 100)}%`;

const HOW = [
  { icon: '1', t: 'We cast', b: 'POSECLIP invites creators who match each build and want the work.' },
  { icon: '2', t: 'They try it on', b: 'You ship samples; creators post honest fit clips, labeled Paid partnership.' },
  { icon: '3', t: 'You launch fit-ready', b: 'Every size has a real person in it before the first order.' },
];

export default function FitCastingScreen() {
  const ctaH = useCtaBarHeight();
  const [picked, setPicked] = useState([true, false, true, false, true]);
  const [fee, setFee] = useState(1);
  const [done, setDone] = useState(false);

  const n = picked.filter(Boolean).length;
  const each = FEES_CENTS[fee];
  const gross = n * each;
  const cut = Math.round(gross * FIT_CASTING_FEE);

  return (
    <Screen>
      <Header backHref="/Sellers" />
      <ScreenScroll bottomBar={ctaH}>
        <Rise>
          <View style={{ paddingTop: 10, paddingHorizontal: 16 }}>
            <Eyebrow>Brands · before launch</Eyebrow>
            <Display lineHeight={1.04} accessibilityRole="header" style={{ marginTop: 12 }}>
              Fit Casting
            </Display>
            <Text size={15} lineHeight={1.5} color={color.body} style={{ marginTop: 10 }}>
              Tell us the builds you need. We find creators who match, they post fit clips, and you launch with fit content for every size.
            </Text>
          </View>
          <View>
            <FitSectionLabel>Collection</FitSectionLabel>
            <InfoCard title="Maison Verre · Spring tailoring" detail="Launches Feb 3 · 6 pieces · sizes 0–20" />
          </View>
          <View>
            <FitSectionLabel>Builds to cast</FitSectionLabel>
            <View style={{ marginHorizontal: 16, gap: 8 }}>
              {BUILDS.map(([label, c], i) => (
                <CheckPill
                  key={label}
                  label={label}
                  detail={`${c} creators match`}
                  checked={picked[i]}
                  onToggle={() => {
                    setPicked((p) => p.map((v, j) => (j === i ? !v : v)));
                    setDone(false);
                  }}
                />
              ))}
            </View>
          </View>
          <View>
            <FitSectionLabel>Fee per clip</FitSectionLabel>
            <OptionGroup grid accessibilityLabel="Fee per clip">
              {FEES_CENTS.map((c, i) => (
                <OptionPill
                  key={c}
                  fill
                  label={formatUSD(c)}
                  selected={fee === i}
                  onPress={() => {
                    setFee(i);
                    setDone(false);
                  }}
                />
              ))}
            </OptionGroup>
            <SummaryCard
              style={{ marginTop: 10 }}
              rows={[
                { k: `${n} builds × ${formatUSD(each)}`, v: formatUSD(gross) },
                { k: `Creators get (${pct(1 - FIT_CASTING_FEE)})`, v: formatUSD(gross - cut) },
                { k: `POSECLIP fee (${pct(FIT_CASTING_FEE)})`, v: formatUSD(cut) },
                { k: 'You pay', v: formatUSD(gross), strong: true },
              ]}
            />
          </View>
          <View style={{ paddingBottom: 24 }}>
            <FitSectionLabel>How it works</FitSectionLabel>
            <DiscList items={HOW} />
          </View>
        </Rise>
      </ScreenScroll>
      <CtaBar
        title={done ? 'Casting sent · creators reply in 48 h ✓' : n ? `Send casting · ${formatUSD(gross)}` : 'Pick at least one build'}
        done={done}
        disabled={!n}
        onPress={() => {
          if (n) setDone(true);
        }}
      />
    </Screen>
  );
}
