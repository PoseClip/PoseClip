import React, { useState } from 'react';
import { View } from 'react-native';
import { Header, Screen, ScreenScroll } from '@/ui';
import { Rise } from '@/motion';
import { Display, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { formatUSD } from '@/lib/rules/fees';
import { CtaBar, DiscList, Eyebrow, FitSectionLabel, InfoCard, OptionGroup, OptionPill, SummaryCard, useCtaBarHeight } from '@/components/drops';

/**
 * Fit Lab (design/FitLab.dc.html), a brand tool in the Seller hub: send a sample to a
 * panel of creators matched by height and size before production. Pick a panel size
 * (6 / 12 / 24 creators) and the builds on it, see the price, and book; the CTA turns into
 * "Panel booked · ship samples by Dec 15 ✓" and any change re-arms it. A sample report
 * from the last panel and the opt-in note follow. Back → /Sellers. No search params.
 */
const PANELS: [number, number][] = [
  [6, 90000],
  [12, 160000],
  [24, 290000],
];
const MIXES = ['Under 5′4″', '5′10″ and up', 'Sizes 0–8', 'Sizes 14+', 'Full range'];
const REPORT = [
  { icon: '5′2″', t: 'Size 12 · waist gaps about an inch', b: '3 of 4 creators at this build said the same. Suggest a curved waistband.' },
  { icon: '6′0″', t: 'Size 4 · inseam runs short', b: 'Hits at the ankle bone; tall creators wanted 2 more inches.' },
  { icon: '5′7″', t: 'Size 18 · true to size', b: 'Pleats lie flat, pockets don’t pull. No change needed.' },
];

export default function FitLabScreen() {
  const ctaH = useCtaBarHeight();
  const [panel, setPanel] = useState(0);
  const [mix, setMix] = useState(4);
  const [done, setDone] = useState(false);
  const [size, price] = PANELS[panel];

  return (
    <Screen>
      <Header backHref="/Sellers" />
      <ScreenScroll bottomBar={ctaH}>
        <Rise>
          <View style={{ paddingTop: 10, paddingHorizontal: 16 }}>
            <Eyebrow>Brands · before production</Eyebrow>
            <Display lineHeight={1.04} accessibilityRole="header" style={{ marginTop: 12 }}>
              Fit Lab
            </Display>
            <Text size={15} lineHeight={1.5} color={color.body} style={{ marginTop: 10 }}>
              Send samples to a panel of creators matched by height and size. They wear them and tell you how they fit, before you make thousands.
            </Text>
          </View>
          <View>
            <FitSectionLabel>Sample</FitSectionLabel>
            <InfoCard title="Pleated wool trouser · sample 2" detail="Sizes 24–36 · first run of 3,000 units" />
          </View>
          <View>
            <FitSectionLabel>Panel</FitSectionLabel>
            <OptionGroup accessibilityLabel="Panel">
              {PANELS.map(([n, c], i) => (
                <OptionPill
                  key={n}
                  label={`${n} creators · ${formatUSD(c)}`}
                  selected={panel === i}
                  onPress={() => {
                    setPanel(i);
                    setDone(false);
                  }}
                />
              ))}
            </OptionGroup>
          </View>
          <View>
            <FitSectionLabel>Builds on the panel</FitSectionLabel>
            <OptionGroup accessibilityLabel="Builds on the panel">
              {MIXES.map((label, i) => (
                <OptionPill
                  key={label}
                  label={label}
                  selected={mix === i}
                  onPress={() => {
                    setMix(i);
                    setDone(false);
                  }}
                />
              ))}
            </OptionGroup>
            <SummaryCard
              style={{ marginTop: 10 }}
              rows={[
                { k: `Panel of ${size}`, v: formatUSD(price) },
                { k: 'Reports in', v: '10 days after samples arrive' },
                { k: 'You pay', v: formatUSD(price), strong: true },
              ]}
            />
          </View>
          <View>
            <FitSectionLabel>Sample report, last panel</FitSectionLabel>
            <DiscList items={REPORT} />
          </View>
          <Text size={12} lineHeight={1.5} color={color.sub} style={{ margin: 16, marginTop: 14, marginBottom: 38 }}>
            Creators opt in and are paid for every panel. You get their fit answers, never data about shoppers. Fit Lab replaces the old insight reports.
          </Text>
        </Rise>
      </ScreenScroll>
      <CtaBar title={done ? 'Panel booked · ship samples by Dec 15 ✓' : `Book a panel · ${formatUSD(price)}`} done={done} onPress={() => setDone(true)} />
    </Screen>
  );
}
