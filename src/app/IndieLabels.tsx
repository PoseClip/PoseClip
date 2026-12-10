import React, { useState } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Screen, ScreenScroll, Header, ScreenTitle, Button } from '@/ui';
import { Rise } from '@/motion';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { GradientFill } from '@/components/runway';
import { OptionPills, NumberedPerk } from '@/components/protools';

/**
 * Small labels (design/IndieLabels.dc.html).
 * What POSECLIP offers independent labels (four numbered perks) and the
 * Runway Week application: pick a show slot, then "Apply · <slot>" →
 * "Applied ✓ · we reply within 5 days" (changing the slot resets it).
 * The apply button floats over a white fade. No search params. Back → /Sellers.
 */
const PERKS = [
  { n: '1', t: 'Seller Hub', d: 'Your storefront, orders and payouts in one place. Import from Shopify in minutes.' },
  { n: '2', t: 'Featured drops', d: 'Every new label gets a featured drop slot in the Drops calendar in its first 90 days.' },
  { n: '3', t: 'Runway Week', d: 'POSECLIP’s biggest week each season: creators of every size walk your collection, shoppable from the runway.' },
  { n: '4', t: 'Made to Demand', d: 'Take pre-orders first and only produce when you hit your factory minimum.' },
];
const SLOTS = ['Evening show', 'Daytime presentation', 'Studio walk-through'];

export default function IndieLabelsScreen() {
  const insets = useSafeAreaInsets();
  const [slot, setSlot] = useState(0);
  const [sent, setSent] = useState(false);
  const bottom = Math.max(insets.bottom, 34);

  return (
    <Screen>
      <Header backHref="/Sellers" />
      <ScreenScroll bottomBar={14 + 52 + bottom + 30}>
        <Rise>
          <ScreenTitle title="Small labels" right={<Label color={color.sub}>Seller hub</Label>} />
          <View style={{ paddingTop: 14, paddingHorizontal: 16, gap: 16 }}>
            <Text size={22} weight={300} lineHeight={1.3}>
              Built for independent designers big platforms skip.
            </Text>
            <View accessibilityRole="list">
              {PERKS.map((p) => (
                <NumberedPerk key={p.n} {...p} />
              ))}
            </View>
            <View style={{ gap: 8 }}>
              <Label color={color.sub}>Apply for Runway Week · Jan 18–24</Label>
              <OptionPills
                accessibilityLabel="Show slot"
                outline="ink"
                uppercase
                options={SLOTS}
                value={slot}
                onChange={(i) => {
                  setSlot(i);
                  setSent(false);
                }}
              />
              <Text size={12} lineHeight={1.5} color={color.sub}>
                Runway slots are paid. You get your collection walked by creators of every height and size, shoppable right away, plus the Seller Hub fee on what sells. Labels with a verified Seller Hub and up to 40 pieces qualify. Seller Hub Pro members get priority review.
              </Text>
            </View>
          </View>
        </Rise>
      </ScreenScroll>
      <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, paddingTop: 14, paddingHorizontal: 16, paddingBottom: bottom }}>
        <GradientFill
          stops={[
            { offset: 0, color: color.paper, opacity: 0 },
            { offset: 0.22, color: color.paper },
            { offset: 1, color: color.paper },
          ]}
        />
        <Button title={sent ? 'Applied ✓ · we reply within 5 days' : `Apply · ${SLOTS[slot].toLowerCase()}`} accessibilityLabel={sent ? 'Applied. We reply within 5 days' : `Apply, ${SLOTS[slot]}`} onPress={() => setSent(true)} />
      </View>
    </Screen>
  );
}
