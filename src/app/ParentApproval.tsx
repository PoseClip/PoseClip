import React, { useState } from 'react';
import { View } from 'react-native';
import { Href } from 'expo-router';
import { Screen, ScreenScroll, Header, ScreenTitle, Button } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { formatUSD } from '@/lib/rules/fees';
import { OptionRow, NoticeBox, PiecePanel, PayButton, SectionHead, SAMPLE_ORDER_TOTAL_CENTS } from '@/components/orders';

/**
 * Shop 3c · Ask a parent (design/ParentApproval.dc.html).
 * Buyers under 18 send the order to a parent or guardian before anything is charged:
 * pick who (Apple family organizer / another parent by secure link), Ask for approval,
 * then Waiting → Approved (→ Confirmed, "See order") or Not approved (→ Bag, "Back to bag").
 * While waiting, "Keep browsing" goes to Main. The two "Preview:" buttons are the
 * design's own way to show both answers and are kept as drawn. No search params.
 */
const WHO = [
  { name: 'Aisha Williams (Mom)', sub: 'Your Apple family organizer' },
  { name: 'Another parent or guardian', sub: 'We email them a secure link' },
];
type Status = 'open' | 'wait' | 'yes' | 'no';

export default function ParentApprovalScreen() {
  const [who, setWho] = useState(0);
  const [st, setSt] = useState<Status>('open');
  const total = formatUSD(SAMPLE_ORDER_TOTAL_CENTS, { cents: true });

  const nextHref: Href = st === 'yes' ? '/Confirmed' : st === 'no' ? '/Bag' : '/Main';
  const nextLabel = st === 'yes' ? 'See order' : st === 'no' ? 'Back to bag' : 'Keep browsing';
  const stTitle = st === 'yes' ? 'Approved' : st === 'no' ? 'Not approved' : 'Waiting for approval';
  const stText =
    st === 'yes'
      ? 'Aisha approved your order. It’s placed and the receipt is on its way.'
      : st === 'no'
        ? 'Aisha didn’t approve this order, so nothing was charged. The pieces are back in your bag.'
        : `We sent your order to ${who === 0 ? 'Aisha' : 'your parent'}. We’ll notify you as soon as they answer.`;

  return (
    <Screen>
      <Header backHref="/Checkout" />
      <ScreenScroll contentContainerStyle={{ paddingBottom: 32 }}>
        <Rise>
          <ScreenTitle title="Ask a parent" right={<Label color={color.sub}>Under 18</Label>} />
          <Text size={14} lineHeight={1.5} color={color.body} style={{ marginTop: 14, marginHorizontal: 16 }}>
            You’re under 18, so a parent or guardian approves your orders before we charge anything. Your app store tells us who that is.
          </Text>
          <PiecePanel title="Soft-shoulder blazer + 1 more" meta="Maison Verre · Standard shipping" value={total} style={{ marginTop: 14, marginHorizontal: 16 }} />

          {st === 'open' ? (
            <View>
              <View accessibilityLabel="Send to" style={{ paddingHorizontal: 16, paddingTop: 16 }}>
                <SectionHead title="Send the request to" />
                <View accessibilityRole="radiogroup" accessibilityLabel="Send the request to">
                  {WHO.map((w, i) => (
                    <OptionRow key={w.name} name={w.name} sub={w.sub} selected={who === i} onPress={() => setWho(i)} minHeight={60} />
                  ))}
                </View>
              </View>
              <View style={{ paddingHorizontal: 16, paddingTop: 16 }}>
                <PayButton label="Ask for approval" onPress={() => setSt('wait')} />
              </View>
            </View>
          ) : (
            <View>
              <NoticeBox title={stTitle} body={stText} tone={st === 'yes' ? 'ink' : st === 'no' ? 'oxblood' : 'quiet'} style={{ marginTop: 16, marginHorizontal: 16 }} />
              {st === 'wait' ? (
                <View style={{ flexDirection: 'row', gap: 8, paddingHorizontal: 16, paddingTop: 12 }}>
                  <View style={{ flex: 1 }}>
                    <Button title="Preview: approved" variant="outline" onPress={() => setSt('yes')} style={{ height: 54, borderRadius: 27 }} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Button title="Preview: declined" variant="outline" onPress={() => setSt('no')} style={{ height: 54, borderRadius: 27 }} />
                  </View>
                </View>
              ) : null}
              <View style={{ paddingHorizontal: 16, paddingTop: 12 }}>
                <PayButton label={nextLabel} href={nextHref} />
              </View>
            </View>
          )}

          <Text size={12} lineHeight={1.5} color={color.sub} style={{ marginTop: 10, marginHorizontal: 16 }}>
            Nothing is charged until your parent approves. Requests expire after 48 hours and the pieces go back on sale. Your parent sees the pieces, the seller and the total, never your messages. Under Texas, Utah and Louisiana app store laws, the approval comes through Apple or Google; elsewhere we ask the same way. Questions: support@poseclip.com.
          </Text>
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
