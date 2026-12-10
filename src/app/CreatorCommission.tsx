import React, { useState } from 'react';
import { View } from 'react-native';
import { Screen, ScreenScroll, Header, Button, BottomBar, Chip, ChipRow } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label, Display } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { CREATOR_SHARE_OF_FEE, SELLER_HUB_FEE, formatUSD } from '@/lib/rules/fees';
import { ATTRIBUTION_DAYS } from '@/lib/rules/account';
import { SplitCard, cardFeeLabel, pct } from '@/components/money';

/**
 * CreatorCommission (design/CreatorCommission.dc.html) · "Seller Hub fee".
 * How the flat 20% fee splits: pick "A creator drove it" (10% creator + 10% POSECLIP) or
 * "Found by search" (POSECLIP keeps 20%) and the split card for the $325 loafer recomputes
 * from splitSellerHubSale. "Got it" toggles to "Got it ✓" (local state, as in the design).
 * Back → /Sellers. No search params.
 */

const LOAFER_CENTS = 32_500;
const WAYS = ['A creator drove it', 'Found by search'] as const;

export default function CreatorCommissionScreen() {
  const [way, setWay] = useState(0);
  const [done, setDone] = useState(false);
  const fee = pct(SELLER_HUB_FEE);
  const creator = pct(CREATOR_SHARE_OF_FEE);

  const how: [string, string, string][] = [
    [String(Math.round(SELLER_HUB_FEE * 100)), 'One rate, every sale', `Card processing (${cardFeeLabel()}) is billed on top, as on Etsy. No listing fees, no monthly fee to sell.`],
    ['½', 'Creators share it', `If a creator’s look sent the shopper, they get ${creator} of the sale from our ${fee}, not on top of it. Found by search or browsing? There’s no creator, so we keep the ${fee}.`],
    ['✓', 'Fit data included', 'See which builds buy and keep your pieces, and where sizes run off.'],
  ];

  return (
    <Screen>
      <Header backHref="/Sellers" />
      <ScreenScroll bottomBar={108}>
        <Rise>
          <View style={{ paddingTop: 10, paddingHorizontal: 16 }}>
            <View style={{ alignSelf: 'flex-start', height: 24, paddingHorizontal: 10, borderRadius: 12, backgroundColor: color.surface, justifyContent: 'center' }}>
              <Label letterSpacing={1.2}>Seller hub</Label>
            </View>
            <Display accessibilityRole="header" lineHeight={1.04} style={{ marginTop: 12 }}>
              Seller Hub fee
            </Display>
            <Text size={15} lineHeight={1.5} color={color.body} style={{ marginTop: 10 }}>
              {`Indie designers pay ${fee} of each sale. When a creator’s look drove it, the creator gets half.`}
            </Text>
          </View>
          <View style={{ paddingHorizontal: 16 }}>
            <Label color={color.sub} style={{ marginTop: 20, marginBottom: 8 }}>
              {`On your ${formatUSD(LOAFER_CENTS)} square-toe loafer`}
            </Label>
            <ChipRow accessibilityLabel="Where the sale came from" style={{ flexWrap: 'nowrap', marginBottom: 8 }}>
              {WAYS.map((label, i) => (
                <Chip
                  key={label}
                  label={label}
                  selected={way === i}
                  onPress={() => {
                    setWay(i);
                    setDone(false);
                  }}
                  style={{ flex: 1, height: 40, borderRadius: 20, borderColor: color.ink }}
                />
              ))}
            </ChipRow>
            <SplitCard saleCents={LOAFER_CENTS} creatorDrove={way === 0} />
          </View>
          <View style={{ paddingHorizontal: 16 }}>
            <Label color={color.sub} style={{ marginTop: 20, marginBottom: 8 }}>
              How it works
            </Label>
            <View style={{ borderTopWidth: 1, borderTopColor: color.ink }}>
              {how.map(([icon, t, b]) => (
                <View key={t} style={{ flexDirection: 'row', gap: 14, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: color.line }}>
                  <View accessible={false} importantForAccessibility="no-hide-descendants" style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: color.surface, alignItems: 'center', justifyContent: 'center' }}>
                    <Text size={14}>{icon}</Text>
                  </View>
                  <View style={{ flex: 1, gap: 2 }}>
                    <Text size={15}>{t}</Text>
                    <Text size={13} lineHeight={1.45} color={color.sub}>
                      {b}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
          <Text size={12} lineHeight={1.5} color={color.sub} style={{ marginVertical: 14, marginHorizontal: 16 }}>
            {`Creators see on every piece that it earns them ${creator}. Attribution: the creator whose look the shopper viewed last, within ${ATTRIBUTION_DAYS} days. Payouts every Friday.`}
          </Text>
          <View style={{ height: 24 }} />
        </Rise>
      </ScreenScroll>
      <BottomBar style={{ paddingHorizontal: 16 }}>
        <Button title={done ? 'Got it ✓' : 'Got it'} variant={done ? 'outline' : 'filled'} onPress={() => setDone(true)} style={{ height: 54, borderRadius: 27 }} />
      </BottomBar>
    </Screen>
  );
}
