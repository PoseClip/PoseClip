import React, { useState } from 'react';
import { View } from 'react-native';
import { Screen, ScreenScroll, Header, ScreenTitle, BottomBar, Press, Icon, Sheet, SheetTitle } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { formatUSD } from '@/lib/rules/fees';
import { OptionRow, CheckLine, PayButton, ReturnCode, ORDER_48213 } from '@/components/orders';

/**
 * Shop 5b · Start a return (design/ReturnRequest.dc.html).
 * Tick the pieces to send back, pick a reason (the design's <select> is an inline
 * chooser sheet here), choose where the refund goes (the Visa or POSECLIP credit with
 * the +5% bonus), then "Get return code · $520" shows the UPS return code, the Dec 18
 * deadline and the refund note, with Back to orders. No search params.
 */
const REASONS = ['Too big', 'Too small', 'Not as pictured', 'Arrived damaged', 'Changed my mind'];
const REFUND = [
  { name: 'Visa • 4821', note: 'Original payment', to: 'your Visa' },
  { name: 'POSECLIP credit', note: 'Instant, +5% bonus', to: 'POSECLIP credit' },
];

export default function ReturnRequestScreen() {
  const order = ORDER_48213;
  const [sel, setSel] = useState<string[]>([order.lines[0].id]);
  const [reason, setReason] = useState(0);
  const [reasonOpen, setReasonOpen] = useState(false);
  const [to, setTo] = useState(0);
  const [done, setDone] = useState(false);
  const amountCents = order.lines.filter((l) => sel.includes(l.id)).reduce((a, l) => a + l.priceCents, 0);
  const ok = amountCents > 0;
  const amount = formatUSD(amountCents);

  return (
    <Screen>
      <Header backHref="/Orders" />
      <ScreenScroll bottomBar={done ? undefined : 108}>
        <Rise>
          {!done ? (
            <ScreenTitle title="Start a return" right={<Label color={color.sub}>{order.number}</Label>} />
          ) : (
            <ScreenTitle title="Return started" />
          )}
          {!done ? (
            <View>
              <Text size={13} color={color.body} style={{ marginTop: 12, marginHorizontal: 16, marginBottom: 6 }}>
                {order.seller} accepts returns for 30 days. Free return shipping.
              </Text>
              <View accessibilityRole="list" style={{ paddingHorizontal: 16 }}>
                {order.lines.map((l) => (
                  <CheckLine key={l.id} name={l.name} variant={l.variant} price={formatUSD(l.priceCents)} tone={l.tone} checked={sel.includes(l.id)} onChange={(on) => setSel((s) => (on ? [...s, l.id] : s.filter((x) => x !== l.id)))} />
                ))}
              </View>
              <View style={{ padding: 16, gap: 14 }}>
                <View style={{ gap: 2 }}>
                  <Label color={color.sub}>Reason</Label>
                  <Press accessibilityRole="button" accessibilityLabel={`Reason, ${REASONS[reason]}`} accessibilityHint="Opens the list of reasons" pressScale={1} onPress={() => setReasonOpen(true)} style={{ height: 48, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: color.ink }}>
                    <Text size={16}>{REASONS[reason]}</Text>
                    <Icon name="chevronDown" size={18} />
                  </Press>
                </View>
                <View accessibilityRole="radiogroup" accessibilityLabel="Refund to">
                  <Label color={color.sub}>Refund to</Label>
                  {REFUND.map((r, i) => (
                    <OptionRow key={r.name} name={r.name} value={r.note} valueSize={12} valueColor={color.sub} selected={to === i} onPress={() => setTo(i)} minHeight={52} />
                  ))}
                </View>
              </View>
            </View>
          ) : (
            <View style={{ padding: 20, paddingHorizontal: 16, alignItems: 'center', gap: 12 }}>
              <ReturnCode />
              <Text size={15} lineHeight={1.5} align="center">
                Show this code at any UPS store by{' '}
                <Text size={15} weight={500}>
                  Dec 18
                </Text>
                . No box or printer needed.
              </Text>
              <Text size={13} color={color.body} align="center" accessibilityLiveRegion="polite">
                Refund of {amount} to {REFUND[to].to} within 5 days of {order.seller} receiving it. We’ll track it in Orders.
              </Text>
              <PayButton label="Back to orders" href="/Orders" style={{ alignSelf: 'stretch', marginTop: 8 }} />
            </View>
          )}
        </Rise>
      </ScreenScroll>
      {!done ? (
        <BottomBar>
          <PayButton label={ok ? `Get return code · ${amount}` : 'Choose a piece'} disabled={!ok} onPress={() => setDone(true)} />
        </BottomBar>
      ) : null}

      <Sheet inline visible={reasonOpen} onClose={() => setReasonOpen(false)} title="Reason">
        <SheetTitle title="Reason" />
        <View accessibilityRole="radiogroup" accessibilityLabel="Reason" style={{ marginTop: 8 }}>
          {REASONS.map((r, i) => (
            <OptionRow
              key={r}
              name={r}
              selected={reason === i}
              onPress={() => {
                setReason(i);
                setReasonOpen(false);
              }}
              dot="right"
              minHeight={52}
              last={i === REASONS.length - 1}
            />
          ))}
        </View>
      </Sheet>
    </Screen>
  );
}
