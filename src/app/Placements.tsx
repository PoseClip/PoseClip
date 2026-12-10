import React, { useState } from 'react';
import { Screen, ScreenScroll, Header } from '@/ui';
import { Rise } from '@/motion';
import { formatUSD } from '@/lib/rules';
import { HubTitle, SectionLabel, OptionPills, SummaryBox, PerkList, FinePrint, CtaBar, CtaButton, useCtaBarHeight } from '@/components/protools';

/**
 * Featured placements (design/Placements.dc.html).
 * Brands pick a flat-fee slot (Featured drop or Runway Week show), see the
 * price summary and what they get, then "Request · $X" → "Requested · we confirm
 * your date ✓". Changing the slot resets the request. No search params. Back → /Sellers.
 */
const KINDS = [
  { label: 'Featured drop', name: 'Featured drop', cents: 150000, what: 'One day at the top of Drops, with a reminder to everyone who saved your label' },
  { label: 'Runway Week', name: 'Runway Week show', cents: 600000, what: 'A 20-minute show walked by creators of every height and size, shoppable from the runway' },
];

export default function PlacementsScreen() {
  const barH = useCtaBarHeight();
  const [kind, setKind] = useState(0);
  const [done, setDone] = useState(false);
  const k = KINDS[kind];
  const price = formatUSD(k.cents);

  return (
    <Screen>
      <Header backHref="/Sellers" />
      <ScreenScroll bottomBar={barH}>
        <Rise>
          <HubTitle pill eyebrow="Brands and designers" title="Featured placements" titleSize={34} body="Flat fees for a featured slot in the Drops calendar or a spot in Runway Week. Always labeled Featured." />
          <SectionLabel>Placement</SectionLabel>
          <OptionPills
            accessibilityLabel="Placement"
            columns={2}
            outline="ink"
            options={KINDS.map((x) => x.label)}
            value={kind}
            onChange={(i) => {
              setKind(i);
              setDone(false);
            }}
            style={{ marginHorizontal: 16, marginBottom: 6 }}
          />
          <SummaryBox
            lines={[
              { k: k.name, v: price },
              { k: 'Per click or view', v: 'none, flat fee' },
              { k: 'You pay', v: price, weight: 600 },
            ]}
          />
          <SectionLabel>What you get</SectionLabel>
          <PerkList
            perks={[
              { icon: '★', t: k.name, b: k.what },
              { icon: '▶', t: 'Clips you keep', b: 'Every clip from the slot is yours to reuse on your own site.' },
              { icon: '✓', t: 'Labeled', b: 'Shoppers see “Featured” on paid placements, every time.' },
            ]}
          />
          <FinePrint>Prices are flat, not per click. New small labels still get one free featured drop in their first 90 days.</FinePrint>
        </Rise>
      </ScreenScroll>
      <CtaBar>
        <CtaButton tone={done ? 'done' : 'ink'} title={done ? 'Requested · we confirm your date ✓' : `Request · ${price}`} onPress={() => setDone(true)} />
      </CtaBar>
    </Screen>
  );
}
