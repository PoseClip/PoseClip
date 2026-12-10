import React from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Screen, Button, Wordmark, Figure } from '@/ui';
import { Rise, Hero } from '@/motion';
import { Text, Label, Display } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { formatUSD } from '@/lib/rules/fees';
import { TotalsRow, ORDER_48213, linesSubtotalCents } from '@/components/orders';

/**
 * Shop 4 · Confirmed (design/Confirmed.dc.html).
 * Stone backdrop with the walking figure over the dark stage and the wordmark; a white
 * panel rises from 350 pt with the order number, "It's on its way.", the shipping note,
 * receipt line, the line total and three actions: Shoot it when it arrives (→ Capture),
 * Track your order (→ Orders), Back to the feed (→ Main). No header, no search params.
 */
export default function ConfirmedScreen() {
  const insets = useSafeAreaInsets();
  const order = ORDER_48213;

  return (
    <Screen background={color.stone}>
      <View style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 420, overflow: 'hidden' }}>
        <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '22%', backgroundColor: color.darkStage }} />
        <Hero style={{ position: 'absolute', top: 96, bottom: 24, left: 0, right: 0, alignItems: 'center', justifyContent: 'flex-end' }}>
          <Figure angle="Walk" height={300} />
        </Hero>
        <View style={{ position: 'absolute', top: insets.top + 7, left: 0, right: 0, alignItems: 'center' }}>
          <Wordmark />
        </View>
      </View>

      <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, top: 350, backgroundColor: color.paper, borderTopLeftRadius: 22, borderTopRightRadius: 22, overflow: 'hidden' }}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingTop: 24, paddingHorizontal: 20, paddingBottom: Math.max(insets.bottom, 34) + 8 }}>
          <Rise style={{ gap: 14 }}>
            <Label letterSpacing={1.7} color={color.sub}>
              Order {order.number} · Confirmed
            </Label>
            <Display size={38} lineHeight={1} accessibilityRole="header">
              It’s on its way.
            </Display>
            <Text size={14} lineHeight={1.5} color={color.body}>
              Two pieces from Look 01 ship from Paris in 2–4 days. @noor.wears gets creator credit for styling it.
            </Text>
            <Text size={13} color={color.sub}>
              Your receipt is on its way to noor@studio.co from receipts@poseclip.com.
            </Text>
            <TotalsRow label="Blazer + trouser" value={formatUSD(linesSubtotalCents(order.lines))} padTop={12} padBottom={12} style={{ borderTopWidth: 1, borderTopColor: color.ink, borderBottomWidth: 1, borderBottomColor: color.line }} />
            <View style={{ gap: 10, marginTop: 6 }}>
              <Button title="Shoot it when it arrives" href="/Capture" />
              <Button title="Track your order" variant="outline" href="/Orders" />
              <Button title="Back to the feed" variant="outline" href="/Main" replace />
            </View>
          </Rise>
        </ScrollView>
      </View>
    </Screen>
  );
}
