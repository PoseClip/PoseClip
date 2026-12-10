import React, { useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen, ScreenScroll, Header, BottomBar, Button, Press } from '@/ui';
import { Rise } from '@/motion';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { OptionRow } from '@/components/orders';
import { mailTo } from '@/components/help';
import { formatUSD, PRO_MONTHLY_CENTS } from '@/lib/rules/fees';
import { FEE_LABEL, ProTitle } from '@/components/pro';

/**
 * Pro payment failed (design/ProPaymentFailed.dc.html).
 * Status box, the grace-period timeline (Pro stays on 7 days, retries Dec 19 and 21, Free on Dec 23),
 * card choice and "Pay $29 now": the expired Visa is declined again, the Mastercard pays,
 * "Add a new card" opens /WalletAddCard to add one first. "Move to Free instead" and
 * "Back to Plan & billing" go to /ProBilling. No search params.
 */

const PRICE = formatUSD(PRO_MONTHLY_CENTS);
const CARDS = [
  { id: 'visa', label: 'Visa •• 4821', note: 'Expired 11/26 · declined Dec 16', noteColor: color.oxblood },
  { id: 'mc', label: 'Mastercard •• 0093', note: 'Business card on file', noteColor: color.sub },
  { id: 'new', label: 'Add a new card', note: 'Opens a secure Stripe page', noteColor: color.sub },
] as const;
type Card = (typeof CARDS)[number]['id'];

export default function ProPaymentFailedScreen() {
  const router = useRouter();
  const [card, setCard] = useState<Card>('visa');
  const [result, setResult] = useState<'' | 'ok' | 'fail'>('');
  const paid = result === 'ok';
  const failed = result === 'fail';

  const steps: [string, string, boolean][] = paid
    ? [
        ['Dec 16', 'Payment declined', true],
        ['Today', `Paid ${PRICE} with Mastercard •• 0093`, true],
        ['Jan 16', 'Next renewal', false],
      ]
    : [
        ['Dec 16', 'Payment declined. Pro keeps working.', true],
        ['Dec 19', 'We try the card again automatically', false],
        ['Dec 21', 'Last automatic try', false],
        ['Dec 23', `If it still fails, you move to Free and the classic storefront. The ${FEE_LABEL} fee on sales stays the same. Your magazine layout and analytics history stay saved.`, false],
      ];

  const pay = () => {
    if (card === 'new') {
      router.push('/WalletAddCard');
      return;
    }
    setResult(card === 'visa' ? 'fail' : 'ok');
  };

  return (
    <Screen>
      <ScreenScroll bottomBar={108}>
        <Header backHref="/ProBilling" />
        <Rise>
          <ProTitle eyebrow="Seller Hub Pro" title="Your Pro payment didn’t go through" />
          <View accessibilityLiveRegion="polite" style={{ marginHorizontal: 16, paddingVertical: 14, paddingHorizontal: 16, borderRadius: 16, backgroundColor: paid ? '#EAF4EE' : '#FBEDE8' }}>
            <Text size={14} lineHeight={1.5} color={paid ? '#1F5A38' : '#6E1F19'}>
              {paid
                ? 'Paid. Pro carries on, nothing changed for your shop or your buyers.'
                : failed
                  ? 'That card was declined again. Try another card; Pro stays on until Dec 23.'
                  : `Your bank declined ${PRICE} on Dec 16 because the card has expired. Nothing is off yet: Pro stays on for 7 days while you fix it. We also emailed ines@luneatelier.pt.`}
            </Text>
          </View>
          <View accessibilityLabel="What happens next" style={{ paddingTop: 18, paddingHorizontal: 16 }}>
            <Label color={color.sub} accessibilityRole="header">
              What happens next
            </Label>
            <View accessibilityRole="list" style={{ marginTop: 10, paddingLeft: 16, borderLeftWidth: 1.5, borderLeftColor: color.lineStrong }}>
              {steps.map(([d, t, done]) => (
                <View key={d} accessible accessibilityLabel={`${d}, ${t}${done ? ', done' : ''}`} style={{ paddingBottom: 14 }}>
                  <View style={{ position: 'absolute', left: -22, top: 3, width: 11, height: 11, borderRadius: 5.5, backgroundColor: done ? color.ink : color.paper, borderWidth: done ? 0 : 1.5, borderColor: color.muted }} />
                  <Text size={12} color={color.sub}>
                    {d}
                  </Text>
                  <Text size={14} lineHeight={1.4}>
                    {t}
                  </Text>
                </View>
              ))}
            </View>
          </View>
          <View style={{ paddingTop: 6, paddingHorizontal: 16 }}>
            <Label color={color.sub}>Pay with</Label>
            <View accessibilityRole="radiogroup" accessibilityLabel="Card" style={{ marginTop: 4 }}>
              {CARDS.map((c) => (
                <OptionRow
                  key={c.id}
                  name={c.label}
                  sub={c.note}
                  subColor={c.noteColor}
                  selected={card === c.id}
                  onPress={() => {
                    setCard(c.id);
                    setResult('');
                  }}
                  dot="right"
                  minHeight={52}
                />
              ))}
            </View>
            <Text size={12} lineHeight={1.5} color={color.sub} style={{ marginTop: 10 }}>
              Adding a card opens a secure Stripe page on poseclip.com. Nothing is charged until you tap Pay. Questions:{' '}
              <Text size={12} color={color.sub} accessibilityRole="link" onPress={() => mailTo('billing@poseclip.com')} style={{ textDecorationLine: 'underline' }}>
                billing@poseclip.com
              </Text>
              .
            </Text>
          </View>
          <Press accessibilityRole="link" pressScale={1} onPress={() => router.navigate('/ProBilling')} style={{ margin: 16, alignSelf: 'flex-start', minHeight: 44, justifyContent: 'center' }}>
            <Text size={14} color={color.sub} style={{ textDecorationLine: 'underline' }}>
              Move to Free instead
            </Text>
          </Press>
        </Rise>
      </ScreenScroll>
      <BottomBar style={{ paddingHorizontal: 16 }}>
        {paid ? (
          <Button title="Back to Plan & billing" variant="outline" onPress={() => router.navigate('/ProBilling')} />
        ) : (
          <Button title={`Pay ${PRICE} now`} style={{ height: 54, borderRadius: 27 }} onPress={pay} />
        )}
      </BottomBar>
    </Screen>
  );
}
