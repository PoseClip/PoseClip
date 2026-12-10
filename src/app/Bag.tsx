import React, { useEffect } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import Svg, { Path } from 'react-native-svg';
import { Screen, ScreenScroll, Header, ScreenTitle, BottomBar, Press, Skeleton, EmptyState, ErrorState } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { formatUSD } from '@/lib/rules/fees';
import { bag, bagActions, useBag } from '@/state/bag';
import { useListLoad } from '@/components/profile';
import { BagLine, TotalsBlock, TotalsRow, FitFinePrint, AddressRow, PaymentRow, PayButton, SAMPLE_BAG } from '@/components/orders';

/**
 * Shop 2 · Bag (design/Bag.dc.html).
 * Pieces in the bag with − / + quantity, "Complete Look 01" suggestions, the order
 * summary (ship to, pay with, subtotal, free shipping, tax at checkout) and a
 * Checkout bar that carries the subtotal. Quantities and removal go through the bag store.
 *
 * Search params:
 *   state  loading | empty | error   (default: the live bag)   e.g. /Bag?state=empty
 * The first time the screen opens with nothing in the bag (and no `state`), the
 * design's two Look 01 pieces are added so the screen can be previewed as drawn.
 */
let seeded = false;

export default function BagScreen() {
  const params = useLocalSearchParams<{ state?: string }>();
  const items = useBag((s) => s.items);

  useEffect(() => {
    if (seeded || params.state) return;
    seeded = true;
    if (bag.get().items.length === 0) SAMPLE_BAG.forEach((p) => bagActions.add(p));
  }, [params.state]);

  const { status, retry } = useListLoad(items.length, params.state, 600);
  const count = items.reduce((a, i) => a + i.qty, 0);
  const subtotal = formatUSD(bagActions.subtotalCents(items));
  const ready = status === 'ready';

  return (
    <Screen>
      <Header backHref="/Product" />
      {status === 'empty' ? (
        <EmptyState glyph="◻" title="Your bag is empty" body="Tap any tagged piece in a look to see it, then add it here." actionLabel="Back to the feed" actionHref="/Main" />
      ) : status === 'error' ? (
        <ErrorState what="your bag" onRetry={retry} />
      ) : (
        <ScreenScroll bottomBar={108}>
          <Rise>
            <ScreenTitle title="Your bag" right={ready ? <Label color={color.sub}>{count} pieces</Label> : null} />
            {status === 'loading' ? (
              <View>
                {[0, 1].map((i) => (
                  <View key={i} style={{ flexDirection: 'row', gap: 14, padding: 16, borderBottomWidth: 1, borderBottomColor: color.line }}>
                    <Skeleton width={96} height={128} radius={0} />
                    <View style={{ flex: 1, gap: 8 }}>
                      <Skeleton width="40%" height={10} />
                      <Skeleton width="70%" height={16} />
                      <Skeleton width="30%" height={12} />
                    </View>
                  </View>
                ))}
              </View>
            ) : (
              <View accessibilityRole="list">
                {items.map((it) => (
                  <BagLine key={it.id} item={it} onQty={(q) => bagActions.setQty(it.id, q)} />
                ))}
              </View>
            )}

            <View accessibilityLabel="Complete the look" style={{ marginTop: 18, marginHorizontal: 16, borderWidth: 1, borderColor: color.ink }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, paddingHorizontal: 10, borderBottomWidth: 1, borderBottomColor: color.ink }}>
                <Label letterSpacing={1.5} lineHeight={1.3}>
                  Complete{'\n'}Look 01
                </Label>
                <Label letterSpacing={1.5} lineHeight={1.3} color={color.sub} align="right">
                  2 pieces{'\n'}left
                </Label>
              </View>
              <View style={{ flexDirection: 'row' }}>
                <Suggestion label="Sheer knit tank · $95" d="M24 6 L28 6 Q32 12 36 6 L40 6 L40 14 Q44 18 44 24 L44 44 L20 44 L20 24 Q20 18 24 14 Z" divider />
                <Suggestion label="Square-toe loafer · $325" d="M6 34 Q6 22 20 22 H34 Q42 22 48 28 L58 32 V38 H6 Z M20 26 H34" />
              </View>
            </View>

            <TotalsBlock style={{ marginTop: 22, marginHorizontal: 16, marginBottom: 20 }}>
              <AddressRow value="Brooklyn, NY 11216" href="/Wallet" />
              <PaymentRow value="Card ending 4821" href="/Wallet" />
              <TotalsRow label="Subtotal" value={ready ? subtotal : '—'} padTop={12} />
              <TotalsRow label="Shipping" value="Free" />
              <TotalsRow label="Tax" value="Calculated at checkout" muted padBottom={12} />
              <FitFinePrint style={{ marginTop: 6 }} />
            </TotalsBlock>
          </Rise>
        </ScreenScroll>
      )}
      {status === 'loading' || ready ? (
        <BottomBar>
          <PayButton label="Checkout" amount={ready ? subtotal : '—'} href="/Checkout" disabled={!ready} />
        </BottomBar>
      ) : null}
    </Screen>
  );
}

/** One "Complete Look 01" cell: the piece outline from the design and "name · price", linking to the piece. */
function Suggestion({ label, d, divider }: { label: string; d: string; divider?: boolean }) {
  const router = useRouter();
  return (
    <Press accessibilityRole="link" accessibilityLabel={label} pressScale={0.98} onPress={() => router.push('/Product')} style={{ flex: 1, alignItems: 'center', gap: 4, padding: 12, borderRightWidth: divider ? 1 : 0, borderRightColor: color.ink }}>
      <Svg width={56} height={42} viewBox="0 0 64 48" accessible={false} importantForAccessibility="no">
        <Path d={d} fill="none" stroke={color.ink} strokeWidth={1.2} />
      </Svg>
      <Text size={12}>{label}</Text>
    </Press>
  );
}
