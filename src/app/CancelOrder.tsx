import React, { useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Screen, ScreenScroll, Header, BottomBar, Press } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label, Display } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { formatUSD } from '@/lib/rules/fees';
import { OptionRow, NoticeBox, PiecePanel, PayButton, ORDER_48409 } from '@/components/orders';

/**
 * Shop 5a · Cancel this order? (design/CancelOrder.dc.html), a full page pushed from Orders.
 * Back + POSECLIP header, the order card with its status, an optional reason radio, the
 * refund box and the fine print; a fixed bottom bar holds "Cancel order" (oxblood outline)
 * and "Keep my order" (→ Orders). After canceling: the status turns oxblood, the refund box
 * turns green and the bar shows "Back to orders" (→ Orders). No search params.
 */
const REASONS = ['Ordered by mistake', 'Wrong size', 'Found it cheaper', 'Arrives too late', 'Something else'];

export default function CancelOrderScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [why, setWhy] = useState('');
  const [done, setDone] = useState(false);
  const order = ORDER_48409;
  const line = order.lines[0];
  const amount = formatUSD(line.priceCents, { cents: true });
  // Bar: 12 top + 52 button + 8 + 44 link (or 54 button) + the bottom inset.
  const barH = 12 + (done ? 54 : 52 + 8 + 44) + Math.max(insets.bottom, 16);
  const toOrders = () => (router.canGoBack() ? router.back() : router.replace('/Orders'));

  return (
    <Screen>
      <Header backHref="/Orders" />
      <ScreenScroll bottomBar={barH}>
        <Rise>
          <View style={{ paddingTop: 4, paddingHorizontal: 16, paddingBottom: 14 }}>
            <Label color={color.sub}>Order {order.number}</Label>
            <Display size={32} lineHeight={1.05} style={{ marginTop: 4 }} accessibilityRole="header">
              Cancel this order?
            </Display>
          </View>
          <PiecePanel
            title={line.name}
            titleSize={16}
            meta={`${order.seller} · ${line.variant} · ${formatUSD(line.priceCents)}`}
            status={done ? 'Canceled today' : 'Preparing · ships by Dec 4 · not shipped yet'}
            statusColor={done ? color.oxblood : color.success}
            tone={line.tone}
            border="ink"
            style={{ marginHorizontal: 16 }}
          />
          {!done ? (
            <View style={{ paddingTop: 18, paddingHorizontal: 16 }}>
              <Label color={color.sub}>Why are you canceling?</Label>
              <Text size={12} color={color.sub} style={{ marginTop: 2 }}>
                Optional. Only the seller and our team see it.
              </Text>
              <View accessibilityRole="radiogroup" accessibilityLabel="Reason" style={{ marginTop: 6 }}>
                {REASONS.map((r) => (
                  <OptionRow key={r} name={r} selected={why === r} onPress={() => setWhy(r)} dot="right" minHeight={52} />
                ))}
              </View>
            </View>
          ) : null}
          <NoticeBox
            tone={done ? 'refund' : 'quiet'}
            bg={done ? undefined : color.surface}
            body={done ? `Canceled. ${amount} goes back to ${order.paidWith}. Most banks show it in 5 to 10 business days. ${order.seller} has been told not to ship.` : `You’ll get ${amount} back to ${order.paidWith}, the card you paid with. Shipping was free.`}
            style={{ margin: 16 }}
          />
          <Text size={12} lineHeight={1.5} color={color.sub} style={{ marginHorizontal: 16, marginBottom: 16 }}>
            You can cancel until the seller ships. After that, start a return instead.
          </Text>
        </Rise>
      </ScreenScroll>
      <BottomBar style={{ paddingHorizontal: 16 }}>
        {!done ? (
          <>
            <PayButton label="Cancel order" variant="oxbloodOutline" height={52} onPress={() => setDone(true)} />
            <Press accessibilityRole="link" pressScale={1} onPress={toOrders} style={{ minHeight: 44, alignItems: 'center', justifyContent: 'center' }}>
              <Text size={13} color={color.sub}>
                Keep my order
              </Text>
            </Press>
          </>
        ) : (
          <PayButton label="Back to orders" onPress={toOrders} />
        )}
      </BottomBar>
    </Screen>
  );
}
