import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { SheetScreen, Press } from '@/ui';
import { Text, Label, Display } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { formatUSD } from '@/lib/rules/fees';
import { useSheetNav } from '@/components/social';
import { OptionRow, NoticeBox, PiecePanel, PayButton, ORDER_48409 } from '@/components/orders';

/**
 * Shop 5a · Cancel this order? (design/CancelOrder.dc.html), presented as a sheet over
 * Orders (src/app/_layout.tsx lists it as a transparent modal). The order card with its
 * status, an optional reason radio, the refund box, "Cancel order" (oxblood outline) and
 * "Keep my order" (closes). After canceling: the status turns oxblood, the refund box
 * turns green and "Back to orders" returns to Orders. No search params.
 * Routes: '/Orders' (under the sheet and after Back to orders).
 */
const REASONS = ['Ordered by mistake', 'Wrong size', 'Found it cheaper', 'Arrives too late', 'Something else'];

export default function CancelOrderScreen() {
  const nav = useSheetNav({ under: '/Orders' });
  const [why, setWhy] = useState('');
  const [done, setDone] = useState(false);
  const order = ORDER_48409;
  const line = order.lines[0];
  const amount = formatUSD(line.priceCents, { cents: true });

  return (
    <SheetScreen title="Cancel this order?" maxHeight={0.92}>
      <ScrollView style={{ flexGrow: 0, flexShrink: 1 }} contentContainerStyle={{ paddingHorizontal: 4, gap: 14 }} showsVerticalScrollIndicator={false} bounces={false}>
        <View>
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
        />
        {!done ? (
          <View style={{ paddingTop: 4 }}>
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
        />
        <Text size={12} lineHeight={1.5} color={color.sub}>
          You can cancel until the seller ships. After that, start a return instead.
        </Text>
        <View style={{ borderTopWidth: 1, borderTopColor: color.line, paddingTop: 12, gap: 8 }}>
          {!done ? (
            <>
              <PayButton label="Cancel order" variant="oxbloodOutline" height={52} onPress={() => setDone(true)} />
              <Press accessibilityRole="button" pressScale={1} onPress={nav.close} style={{ minHeight: 44, alignItems: 'center', justifyContent: 'center' }}>
                <Text size={13} color={color.sub}>
                  Keep my order
                </Text>
              </Press>
            </>
          ) : (
            <PayButton label="Back to orders" onPress={() => nav.toRoot('/Orders')} />
          )}
        </View>
      </ScrollView>
    </SheetScreen>
  );
}
