import React, { useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen, ScreenScroll, Header, BottomBar, Press, Icon } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label, Display } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { formatUSD } from '@/lib/rules/fees';
import { OptionRow, NoticeBox, PayButton, SAMPLE_ORDER_TOTAL_CENTS } from '@/components/orders';

/**
 * Shop 3b · Payment declined (design/PaymentDeclined.dc.html).
 * The decline box, the 15-minute hold note, "Pay another way" radio (Visa declined just
 * now / Apple Pay / Mastercard), + Add a card (→ WalletAddCard), and a bar that either
 * retries the Visa (the box copy changes after a second decline) or pays with the other
 * method (→ Confirmed). Nothing has been charged. No search params.
 */
const METHODS = [
  { id: 'visa', label: 'Visa •• 4821', note: 'Declined just now', noteColor: color.oxblood },
  { id: 'apple', label: 'Apple Pay', note: 'iPhone 16 Pro', noteColor: color.sub },
  { id: 'mc', label: 'Mastercard •• 1190', note: 'Expires 02/27', noteColor: color.sub },
];

export default function PaymentDeclinedScreen() {
  const router = useRouter();
  const [pay, setPay] = useState('visa');
  const [tries, setTries] = useState(1);
  const total = formatUSD(SAMPLE_ORDER_TOTAL_CENTS, { cents: true });
  const visa = pay === 'visa';

  return (
    <Screen>
      <Header backHref="/Checkout" />
      <ScreenScroll bottomBar={124}>
        <Rise>
          <View style={{ paddingHorizontal: 16, paddingTop: 4, paddingBottom: 14 }}>
            <Label color={color.sub}>Checkout</Label>
            <Display size={32} lineHeight={1.05} style={{ marginTop: 4 }} accessibilityRole="header">
              Your card was declined
            </Display>
          </View>
          <NoticeBox
            tone="declined"
            body={tries > 1 ? 'Declined again. Your bank still isn’t allowing it. Try Apple Pay or another card.' : `Visa •• 4821 was declined for ${total}. Your bank didn’t give a reason, and nothing was charged.`}
            style={{ marginHorizontal: 16 }}
          />
          <Text size={13} color={color.body} style={{ marginTop: 12, marginHorizontal: 16 }}>
            Your 2 pieces are held for you for 15 minutes.
          </Text>
          <View style={{ paddingHorizontal: 16, paddingTop: 16 }}>
            <Label color={color.sub}>Pay another way</Label>
            <View accessibilityRole="radiogroup" accessibilityLabel="Payment" style={{ marginTop: 4 }}>
              {METHODS.map((m) => (
                <OptionRow key={m.id} name={m.label} sub={m.note} subColor={m.noteColor} selected={pay === m.id} onPress={() => setPay(m.id)} dot="right" minHeight={52} />
              ))}
            </View>
            <Press accessibilityRole="link" accessibilityLabel="Add a card" pressScale={1} onPress={() => router.push('/WalletAddCard')} style={{ minHeight: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, borderBottomWidth: 1, borderBottomColor: color.line }}>
              <Text size={15}>+ Add a card</Text>
              <Icon name="chevronRight" size={16} color={color.sub} />
            </Press>
          </View>
          <Text size={13} lineHeight={1.5} color={color.sub} style={{ margin: 14, marginHorizontal: 16 }}>
            Banks often stop large or unusual purchases. If you approve it in your bank’s app, the same card usually works on the next try.
          </Text>
        </Rise>
      </ScreenScroll>
      <BottomBar style={{ gap: 6 }}>
        {visa ? <PayButton label="Try Visa •• 4821 again" onPress={() => setTries((t) => t + 1)} /> : <PayButton label={`Pay ${total}`} href="/Confirmed" />}
        <Text size={12} color={color.sub} align="center">
          Nothing has been charged.
        </Text>
      </BottomBar>
    </Screen>
  );
}
