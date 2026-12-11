import React, { useState } from 'react';
import { View } from 'react-native';
import { Screen, ScreenScroll, Header, ScreenTitle, Button } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { NoticeBox, PayButton, ORDER_48213 } from '@/components/orders';

/**
 * Shop 5c · Withdraw (design/Withdraw.dc.html).
 * The EU/UK right of withdrawal: within 14 days of delivery from a business seller, no
 * reason needed. Three steps: Withdraw from contract → confirm (Keep order / Confirm
 * withdrawal) → "Withdrawal received" with Back to orders (→ Orders). Orders only shows
 * the way in when hasWithdrawalRight(sellerRegion) holds. No search params.
 */
export default function WithdrawScreen() {
  const [step, setStep] = useState(0);
  const order = ORDER_48213;

  return (
    <Screen>
      <Header backHref="/Orders" />
      <ScreenScroll contentContainerStyle={{ paddingBottom: 32 }}>
        <Rise>
          <ScreenTitle title="Withdraw" right={<Label color={color.sub}>EU · UK</Label>} />
          <Text size={14} lineHeight={1.5} color={color.body} style={{ marginTop: 14, marginHorizontal: 16 }}>
            You bought from a business seller in the EU or UK, so you can withdraw from this order within 14 days of delivery without giving a reason.
          </Text>
          <View accessible style={{ marginTop: 14, marginHorizontal: 16, padding: 14, borderWidth: 1, borderColor: color.line, borderRadius: 16, gap: 4 }}>
            <Label color={color.sub}>
              Order {order.number} · {order.sellerLegalName}
            </Label>
            <Text size={15}>{order.lines.map((l) => l.name).join(', ')} · €936.33</Text>
            <Text size={12} color={color.sub}>
              Delivered Dec 3 · withdraw by Dec 17, 11:59 PM
            </Text>
          </View>

          {step === 0 ? (
            <View style={{ paddingHorizontal: 16, paddingTop: 16 }}>
              <PayButton label="Withdraw from contract" onPress={() => setStep(1)} />
            </View>
          ) : step === 1 ? (
            <View>
              <View style={{ marginTop: 16, marginHorizontal: 16, padding: 16, borderRadius: 16, backgroundColor: '#F6F5F2' }}>
                <Text size={15}>Confirm you want to withdraw from order {order.number}.</Text>
                <Text size={13} lineHeight={1.5} color={color.body} style={{ marginTop: 6 }}>
                  Send the pieces back within 14 days of today. You get the full price and standard delivery cost back within 14 days of the seller receiving them.
                </Text>
              </View>
              <View style={{ flexDirection: 'row', gap: 8, paddingHorizontal: 16, paddingTop: 12 }}>
                <View style={{ flex: 1 }}>
                  <Button title="Keep order" variant="outline" onPress={() => setStep(0)} style={{ height: 54, borderRadius: 27 }} />
                </View>
                <View style={{ flex: 1.4 }}>
                  <PayButton label="Confirm withdrawal" onPress={() => setStep(2)} />
                </View>
              </View>
            </View>
          ) : (
            <View>
              <NoticeBox title="Withdrawal received" tone="ink" body="Received Dec 9, 2026 at 3:42 PM. We emailed a copy to noor@studio.co. Your free return code is in Orders." style={{ marginTop: 16, marginHorizontal: 16 }} />
              <View style={{ paddingHorizontal: 16, paddingTop: 12 }}>
                <PayButton label="Back to orders" href="/Orders" />
              </View>
            </View>
          )}

          <Text size={12} lineHeight={1.5} color={color.sub} style={{ marginTop: 10, marginHorizontal: 16 }}>
            Shown on EU and UK orders from business sellers for 14 days after delivery, in the app and on the web, with no sign-in beyond the order link. The email copy repeats what you sent and when. Private sellers aren’t covered by this right; their listings say so. Sellers can offer longer returns, never shorter.
          </Text>
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
