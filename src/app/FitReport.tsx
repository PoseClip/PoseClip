import React, { useState } from 'react';
import { View } from 'react-native';
import { Header, Screen, ScreenScroll, ScreenTitle } from '@/ui';
import { Rise } from '@/motion';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { CREATOR_SHARE_OF_FEE } from '@/lib/rules/fees';
import { FitBarRow, FitLegend, InkCard, PieceFit, StatTile } from '@/components/drops';

/**
 * Fit report (design/FitReport.dc.html), Seller hub: returns on fit-tagged looks vs.
 * without, then each piece's runs small / true / runs large bar. Tapping a piece opens
 * its suggested fix (one open at a time; the first is open). "Why it pays" →
 * "Set creator rate" → /CreatorCommission. Back → /Sellers. No search params.
 */
const PIECES: PieceFit[] = [
  {
    name: 'Soft-shoulder blazer',
    n: 64,
    small: 22,
    true: 60,
    large: 18,
    line: 'Most creators size down. Your chart says true to size.',
    fix: 'Add “Runs large: most people size down” to the size guide. Creators who wore it agree 60% of the time.',
  },
  { name: 'Pleated trouser', n: 41, small: 58, true: 37, large: 5, line: 'Most creators size up in the waist.', fix: 'Add “Runs small in the waist” and show the 28 next to the 27 on the piece.' },
  { name: 'Wool overcoat', n: 27, small: 4, true: 88, large: 8, line: 'Fits as charted. Keep it as it is.', fix: 'Nothing to change. True to size for 88% of creators.' },
];

export default function FitReportScreen() {
  const [open, setOpen] = useState(0);
  const creatorPct = `${Math.round(CREATOR_SHARE_OF_FEE * 100)}%`;

  return (
    <Screen>
      <Header backHref="/Sellers" />
      <ScreenScroll>
        <Rise>
          <ScreenTitle
            title="Fit report"
            right={
              <Label letterSpacing={1.4} color={color.sub}>
                Seller hub
              </Label>
            }
          />
          <View style={{ paddingTop: 14, paddingHorizontal: 16, gap: 16 }}>
            <Text size={13} lineHeight={1.5} color={color.sub}>
              What creators who wore your pieces say about fit, and what it does to returns.
            </Text>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <StatTile label="Returns, fit-tagged" value="7%" />
              <StatTile label="Without fit tags" value="19%" outline />
            </View>
            <Label color={color.sub} accessibilityRole="header">
              By piece
            </Label>
            {PIECES.map((p, i) => (
              <FitBarRow key={p.name} piece={p} open={open === i} onToggle={() => setOpen((o) => (o === i ? -1 : i))} />
            ))}
            <FitLegend />
            <InkCard
              eyebrow="Why it pays"
              body={`Each return costs you shipping both ways and a resale markdown. Fit-tagged looks are returned less, so the ${creatorPct} a creator earns on them still leaves you ahead.`}
              actionLabel="Set creator rate"
              actionHref="/CreatorCommission"
            />
          </View>
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
