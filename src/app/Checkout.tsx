import React, { useState } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams, useRouter, Href } from 'expo-router';
import { Screen, ScreenScroll, Header, ScreenTitle, BottomBar } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { formatUSD } from '@/lib/rules/fees';
import { bagActions, useBag } from '@/state/bag';
import { OptionRow, SectionHead, TotalsBlock, TotalsRow, FitFinePrint, PayButton, SHIPPING_OPTIONS, SAMPLE_BAG, checkoutTotals } from '@/components/orders';

/**
 * Shop 3 · Checkout (design/Checkout.dc.html).
 * Ship-to address with Change (→ Wallet), delivery radio (Standard free / Express $18),
 * payment radio (Apple Pay / Visa • 4821), the summary with sales tax collected by
 * POSECLIP and the total, then the pay bar. The total is everything the buyer pays:
 * the design shows no added fees, so no fee math appears here.
 *
 * Search params (design props, with the design's defaults):
 *   result  Approved | Declined | Under 18   (default Approved)   e.g. /Checkout?result=Declined
 *     Approved → /Confirmed · Declined → /PaymentDeclined · Under 18 → /ParentApproval ("Ask a parent to approve")
 */
const PAY = ['Apple Pay', 'Visa • 4821'];

export default function CheckoutScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ result?: string }>();
  const result = params.result ?? 'Approved';
  const items = useBag((s) => s.items);
  // A deep link with an empty bag still previews the design's two pieces.
  const lines = items.length ? items : SAMPLE_BAG.map((p, i) => ({ ...p, id: String(i), qty: 1 }));
  const count = lines.reduce((a, i) => a + i.qty, 0);

  const [ship, setShip] = useState(0);
  const [pay, setPay] = useState(0);
  const totals = checkoutTotals(bagActions.subtotalCents(lines), SHIPPING_OPTIONS[ship].priceCents);
  const total = formatUSD(totals.totalCents, { cents: true });

  const payHref: Href = result === 'Under 18' ? '/ParentApproval' : result === 'Declined' ? '/PaymentDeclined' : '/Confirmed';
  const payLabel = result === 'Under 18' ? 'Ask a parent to approve' : pay === 0 ? 'Pay with Apple Pay' : 'Place order';

  return (
    <Screen>
      <Header backHref="/Bag" />
      <ScreenScroll bottomBar={108}>
        <Rise>
          <ScreenTitle title="Checkout" right={<Label color={color.sub}>{count} pieces</Label>} />

          <View accessibilityLabel="Ship to" style={{ padding: 16, paddingTop: 8, borderBottomWidth: 1, borderBottomColor: color.line }}>
            <SectionHead title="Ship to" changeHref="/Wallet" />
            <Text size={15} lineHeight={1.5}>
              Noor Williams{'\n'}418 Halsey Street, Apt 3{'\n'}Brooklyn, NY 11216
            </Text>
          </View>

          <View accessibilityLabel="Delivery" style={{ paddingHorizontal: 16, paddingTop: 16, paddingBottom: 4 }}>
            <SectionHead title="Delivery" />
            <View accessibilityRole="radiogroup" accessibilityLabel="Delivery">
              {SHIPPING_OPTIONS.map((o, i) => (
                <OptionRow key={o.name} name={o.name} sub={o.when} value={o.priceCents ? formatUSD(o.priceCents) : 'Free'} selected={ship === i} onPress={() => setShip(i)} minHeight={60} />
              ))}
            </View>
          </View>

          <View accessibilityLabel="Pay with" style={{ paddingHorizontal: 16, paddingTop: 16, paddingBottom: 4 }}>
            <SectionHead title="Pay with" />
            <View accessibilityRole="radiogroup" accessibilityLabel="Payment">
              {PAY.map((name, i) => (
                <OptionRow key={name} name={name} selected={pay === i} onPress={() => setPay(i)} minHeight={56} />
              ))}
            </View>
          </View>

          <TotalsBlock style={{ marginTop: 16, marginHorizontal: 16, marginBottom: 24 }}>
            <TotalsRow label="Subtotal" value={formatUSD(totals.subtotalCents)} padTop={12} />
            <TotalsRow label="Shipping" value={totals.shippingCents ? formatUSD(totals.shippingCents) : 'Free'} />
            <TotalsRow label="Sales tax" note="· collected by POSECLIP" value={formatUSD(totals.taxCents, { cents: true })} padBottom={10} />
            <TotalsRow label="Total" value={total} total />
            <Text size={12} lineHeight={1.5} color={color.sub} style={{ marginTop: 6 }}>
              Sold and shipped by Maison Verre. Paid securely with Stripe. Free returns for 30 days. The total above is everything you pay: no added fees. Shipping to Canada, the UK or the EU, import VAT, GST and duties are included in the total, so nothing is due on delivery. Your receipt comes from receipts@poseclip.com.{' '}
              <Text size={12} lineHeight={1.5} color={color.sub} accessibilityRole="link" onPress={() => router.push('/ParentApproval')} style={{ textDecorationLine: 'underline' }}>
                Under 18? A parent approves your order.
              </Text>
            </Text>
            <FitFinePrint style={{ marginTop: 10 }} />
          </TotalsBlock>
        </Rise>
      </ScreenScroll>
      <BottomBar style={{ paddingHorizontal: 16 }}>
        <PayButton label={payLabel} amount={total} href={payHref} />
      </BottomBar>
    </Screen>
  );
}
