import React, { useState } from 'react';
import { View } from 'react-native';
import { BottomBar, Button, Chip, ChipRow, Field, Header, Screen, ScreenScroll, ScreenTitle } from '@/ui';
import { Rise } from '@/motion';
import { Display, Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { CARRIERS, Carrier, DoneMark, GatedButton } from '@/components/seller';

/**
 * Ship order (design/SellerFulfill.dc.html).
 * Order PC-48377: ship-by note, Ship to, Pack list, carrier radios (UPS, USPS, FedEx,
 * DHL) and a tracking number. "Mark as shipped" works once the number has 8+
 * characters (spaces ignored), then shows "Marked as shipped" with
 * "Back to orders" → /Sellers. Back → /Sellers. No search params.
 */
export default function SellerFulfillScreen() {
  const [carrier, setCarrier] = useState<Carrier>('UPS');
  const [num, setNum] = useState('');
  const [done, setDone] = useState(false);
  const ok = num.replace(/\s/g, '').length >= 8;

  return (
    <Screen>
      <ScreenScroll form bottomBar={done ? undefined : 108}>
        <Header backHref="/Sellers" />
        <Rise>
          <ScreenTitle title="Ship order" right={<Label color={color.sub}>PC-48377</Label>} />
          {!done ? (
            <>
              <View style={{ marginTop: 14, marginHorizontal: 16, paddingVertical: 10, paddingHorizontal: 12, backgroundColor: color.surface }}>
                <Text size={13} color={color.body}>
                  Paid Dec 1 · ship by{' '}
                  <Text size={13} weight={500} color={color.oxblood}>
                    Dec 3
                  </Text>
                </Text>
              </View>
              <View style={{ padding: 16, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: color.line }}>
                <Label color={color.sub}>Ship to</Label>
                <Text size={15} lineHeight={1.5} style={{ marginTop: 4 }}>
                  {'Noor Williams\n418 Halsey Street, Apt 3\nBrooklyn, NY 11216 · Standard'}
                </Text>
              </View>
              <View style={{ paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: color.line }}>
                <Label color={color.sub}>Pack</Label>
                <View accessible style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, minHeight: 52, borderBottomWidth: 1, borderBottomColor: color.line }}>
                  <Text size={15} style={{ flex: 1 }}>
                    Square-toe loafer · Black · 38
                  </Text>
                  <Text size={15}>×1</Text>
                </View>
              </View>
              <View style={{ paddingHorizontal: 16, paddingTop: 14, paddingBottom: 24, gap: 14 }}>
                <Label color={color.sub}>Tracking</Label>
                <ChipRow accessibilityLabel="Carrier">
                  {CARRIERS.map((c) => (
                    <Chip
                      key={c}
                      label={c}
                      selected={carrier === c}
                      onPress={() => setCarrier(c)}
                      style={{ height: 36, borderRadius: 18, paddingHorizontal: 16, borderColor: color.ink }}
                    />
                  ))}
                </ChipRow>
                <Field label="Tracking number" value={num} onChangeText={setNum} placeholder="1Z 84F2 0391 7720" autoCapitalize="characters" autoCorrect={false} style={{ letterSpacing: 1 }} />
                <Text size={12} color={color.sub}>
                  Noor gets a shipped alert and can track it in the app. Payout is released when it’s delivered.
                </Text>
              </View>
            </>
          ) : (
            <View accessibilityLiveRegion="polite" style={{ paddingTop: 60, paddingHorizontal: 24, alignItems: 'center', gap: 12 }}>
              <DoneMark />
              <Display size={30} align="center" accessibilityRole="header">
                Marked as shipped
              </Display>
              <Text size={14} color={color.body} align="center">
                {`${carrier} · ${num}. Noor has been told.`}
              </Text>
              <Button title="Back to orders" href="/Sellers" replace style={{ height: 54, borderRadius: 27, marginTop: 10 }} />
            </View>
          )}
        </Rise>
      </ScreenScroll>
      {!done ? (
        <BottomBar style={{ paddingHorizontal: 16 }}>
          <GatedButton title="Mark as shipped" ready={ok} onPress={() => ok && setDone(true)} accessibilityHint={ok ? undefined : 'Add a tracking number first'} />
        </BottomBar>
      ) : null}
    </Screen>
  );
}
