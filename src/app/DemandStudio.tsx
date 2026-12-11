import React, { useState } from 'react';
import { View } from 'react-native';
import { Button, Header, Screen, ScreenScroll, ScreenTitle } from '@/ui';
import { Rise } from '@/motion';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { SIZE_RUN_PREORDER_FEE, formatUSD } from '@/lib/rules/fees';
import { FadeFooter, FADE_FOOTER_HEIGHT } from '@/components/create';
import { StepperRow } from '@/components/storefront';

/**
 * Made to Demand · designer setup (design/DemandStudio.dc.html).
 * Sample tiles (Front, Back, + Detail), steppers for minimum pre-orders (10–500 by 10),
 * price (from $40 by $20) and days open (7–30 by 7), and "If it funds" totals computed
 * from src/lib/rules/fees.ts. "Open pre-orders" flips to "Drop is live ✓"; any change
 * resets it. Back goes to '/Sellers'. No search params.
 *
 * Fee: the design shows 15%, which is the size-run pre-order rate (SIZE_RUN_PREORDER_FEE).
 * docs/CANVAS_NOTES.md also lists a 10% Made to Demand fee (MADE_TO_DEMAND_FEE); swap the
 * constant below if product confirms that rate for this screen.
 */
const FEE_RATE = SIZE_RUN_PREORDER_FEE;
const SAMPLES = [
  ['Front', '#D6D1C8'],
  ['Back', color.stone],
  ['+ Detail', color.surface],
] as const;

export default function DemandStudioScreen() {
  const [min, setMin] = useState(50);
  const [price, setPrice] = useState(340);
  const [days, setDays] = useState(14);
  const [sent, setSent] = useState(false);

  const grossCents = min * price * 100;
  const feeCents = Math.round(grossCents * FEE_RATE);
  const m = (c: number) => formatUSD(c, { cents: false });
  const change = (fn: () => void) => () => {
    fn();
    setSent(false);
  };
  const sum = [
    { k: 'At the minimum', v: m(grossCents), w: 400 as const },
    { k: `POSECLIP fee (${Math.round(FEE_RATE * 100)}%)`, v: `−${m(feeCents)}`, w: 400 as const },
    { k: 'You receive', v: m(grossCents - feeCents), w: 600 as const },
  ];

  return (
    <Screen>
      <Header backHref="/Sellers" />
      <ScreenScroll bottomBar={FADE_FOOTER_HEIGHT + 40}>
        <Rise>
          <ScreenTitle
            title="Made to Demand"
            right={
              <Label letterSpacing={1.4} color={color.sub}>
                Designer
              </Label>
            }
          />
          <View style={{ padding: 16, gap: 18 }}>
            <Text size={13} lineHeight={1.5} color={color.sub}>
              Post a sample. Only make it when enough people pre-order to meet your factory minimum.
            </Text>
            <View style={{ flexDirection: 'row', gap: 6 }}>
              {SAMPLES.map(([t, bg]) => (
                <View key={t} style={{ flex: 1, height: 110, borderRadius: 10, backgroundColor: bg, alignItems: 'center', justifyContent: 'center' }}>
                  <Label letterSpacing={1} color={color.sub}>
                    {t}
                  </Label>
                </View>
              ))}
            </View>
            <View>
              <StepperRow label="Minimum pre-orders" value={String(min)} onLess={change(() => setMin((v) => Math.max(10, v - 10)))} onMore={change(() => setMin((v) => Math.min(500, v + 10)))} />
              <StepperRow label="Price" value={formatUSD(price * 100)} onLess={change(() => setPrice((v) => Math.max(40, v - 20)))} onMore={change(() => setPrice((v) => v + 20))} />
              <StepperRow label="Open for" value={`${days} days`} onLess={change(() => setDays((v) => Math.max(7, v - 7)))} onMore={change(() => setDays((v) => Math.min(30, v + 7)))} />
            </View>
            <View style={{ padding: 14, borderRadius: 14, backgroundColor: color.surface, gap: 8 }}>
              <Label letterSpacing={1.4} color={color.sub}>
                If it funds
              </Label>
              {sum.map((r) => (
                <View key={r.k} style={{ flexDirection: 'row', justifyContent: 'space-between' }} accessible accessibilityLabel={`${r.k}: ${r.v}`}>
                  <Text size={14} weight={r.w}>
                    {r.k}
                  </Text>
                  <Text size={14} weight={r.w}>
                    {r.v}
                  </Text>
                </View>
              ))}
              <Text size={12} color={color.sub}>
                Shoppers pick their size when they pre-order, so you make exactly the size mix that was ordered and nothing sits unsold. If it doesn’t fund, nobody is charged and you pay nothing. Funded drops get a “Funded” badge on your profile.
              </Text>
            </View>
          </View>
        </Rise>
      </ScreenScroll>
      <FadeFooter>
        <Button title={sent ? 'Drop is live ✓' : 'Open pre-orders'} onPress={() => setSent(true)} />
      </FadeFooter>
    </Screen>
  );
}
