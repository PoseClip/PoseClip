import React, { useState } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Screen, ScreenScroll, Header, ScreenTitle, Skeleton, EmptyState, ErrorState } from '@/ui';
import { Rise } from '@/motion';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { formatUSD } from '@/lib/rules/fees';
import { hasWithdrawalRight } from '@/lib/rules/account';
import { UnderlineTabs, Pill } from '@/components/settings';
import { useListLoad } from '@/components/profile';
import { OrderCard, CardActions, Timeline, TimelineStep, OrderLinkRow, Swatch, ORDER_48213, ORDER_48409 } from '@/components/orders';

/**
 * Shop 5 · Orders (design/Orders.dc.html).
 * Active (2) / Past tabs. Active: the Lune Atelier order being prepared (Message seller →
 * Chat, Cancel order → CancelOrder sheet) and the shipped Maison Verre order with its
 * delivery progress (Track package → TrackPackage, Message seller → Chat), then
 * Resell it (→ Resell), Start a return (→ ReturnRequest), Withdraw from contract
 * (→ Withdraw; only on EU/UK business-seller orders, per hasWithdrawalRight) and
 * Problem with this order? (→ Help). Past: delivered pieces with a Review pill (→ ReviewVideo).
 *
 * Search params:
 *   tab    active | past              (default active)
 *   state  loading | empty | error    (default: loaded)   e.g. /Orders?state=empty
 */
const STEPS: TimelineStep[] = [
  { label: 'Ordered', meta: 'Dec 1', state: 'done' },
  { label: 'Shipped', meta: 'Dec 2', state: 'done' },
  { label: 'Out for delivery', state: 'current' },
  { label: 'Delivered', state: 'todo' },
];
const PAST = [
  { name: 'Square-toe loafer', meta: 'Halden · Delivered Nov 12 · $325', tone: '#D6D1C8' },
  { name: 'Sheer knit tank', meta: 'Arc Studio · Delivered Oct 30 · $95', tone: '#E2E2DE' },
  { name: 'Wide-leg denim', meta: 'Maison Verre · Returned Oct 2 · $210', tone: '#CBCBC7' },
];
const ACTIVE_COUNT = 2;

export default function OrdersScreen() {
  const params = useLocalSearchParams<{ tab?: string; state?: string }>();
  const [tab, setTab] = useState(params.tab === 'past' ? 1 : 0);
  const { status, retry } = useListLoad(ACTIVE_COUNT + PAST.length, params.state, 600);
  const prep = ORDER_48409;
  const shipped = ORDER_48213;

  return (
    <Screen>
      <Header backHref="/Settings" />
      <ScreenScroll>
        <Rise>
          <ScreenTitle title="Orders" />
          <UnderlineTabs tabs={[`Active (${ACTIVE_COUNT})`, 'Past']} value={tab} onChange={setTab} accessibilityLabel="Orders" />

          {status === 'loading' ? (
            <View style={{ padding: 16, gap: 12 }}>
              <Skeleton height={150} radius={0} />
              <Skeleton height={260} radius={0} />
              <Skeleton height={52} radius={0} />
            </View>
          ) : status === 'error' ? (
            <ErrorState what="your orders" onRetry={retry} style={{ paddingVertical: 80 }} />
          ) : status === 'empty' ? (
            <EmptyState glyph="▭" title="No orders yet" body="When you buy something, you’ll track it here from the seller to your door." actionLabel="Shop looks" actionHref="/Main" style={{ paddingVertical: 80 }} />
          ) : tab === 0 ? (
            <View>
              <OrderCard number={`Order ${prep.number}`} seller={prep.seller} style={{ margin: 16, marginBottom: 12 }}>
                <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center', paddingVertical: 14, paddingHorizontal: 16 }}>
                  <Swatch width={52} height={64} radius={8} tone={prep.lines[0].tone} />
                  <View style={{ flex: 1, gap: 2 }}>
                    <Text size={16}>Preparing</Text>
                    <Text size={13}>
                      {prep.lines[0].name} · {formatUSD(prep.lines[0].priceCents)}
                    </Text>
                    <Text size={12} color={color.sub}>
                      Ships by Thu, Dec 4
                    </Text>
                  </View>
                </View>
                <CardActions
                  actions={[
                    { label: 'Message seller', href: '/Chat' },
                    { label: 'Cancel order', href: '/CancelOrder', destructive: true },
                  ]}
                  style={{ paddingHorizontal: 16, paddingBottom: 16 }}
                />
              </OrderCard>

              <OrderCard
                number={`Order ${shipped.number}`}
                seller={shipped.seller}
                sellerMuted
                style={{ margin: 16 }}
                footer={[
                  { label: 'Track package', href: '/TrackPackage' },
                  { label: 'Message seller', href: '/Chat' },
                ]}
              >
                <View style={{ flexDirection: 'row', gap: 12, padding: 12 }}>
                  <Swatch width={72} height={96} />
                  <View style={{ flex: 1, gap: 3 }}>
                    <Text size={16} weight={500}>
                      Shipped
                    </Text>
                    <Text size={13} color={color.body}>
                      {shipped.lines.map((l) => l.name).join(', ')}
                    </Text>
                    <Text size={13} color={color.body}>
                      Arrives Mon, Dec 8
                    </Text>
                    <Text size={12} color={color.sub}>
                      UPS {shipped.tracking}
                    </Text>
                  </View>
                </View>
                <Timeline steps={STEPS} accessibilityLabel="Delivery progress" style={{ paddingTop: 4, paddingHorizontal: 12, paddingBottom: 14 }} />
              </OrderCard>

              <View style={{ marginHorizontal: 16 }}>
                <OrderLinkRow title="Resell it · original clips included" href="/Resell" textChevron />
                <OrderLinkRow title="Start a return" href="/ReturnRequest" />
                {hasWithdrawalRight(shipped.sellerRegion) ? <OrderLinkRow title="Withdraw from contract" meta="· EU and UK, 14 days" href="/Withdraw" /> : null}
                <OrderLinkRow title="Problem with this order?" href="/Help" />
              </View>
            </View>
          ) : (
            <View accessibilityRole="list" style={{ paddingHorizontal: 16 }}>
              {PAST.map((o) => (
                <View key={o.name} style={{ flexDirection: 'row', gap: 12, alignItems: 'center', minHeight: 88, borderBottomWidth: 1, borderBottomColor: color.line, paddingVertical: 9 }}>
                  <Swatch width={56} height={70} tone={o.tone} />
                  <View style={{ flex: 1, gap: 2 }}>
                    <Text size={15}>{o.name}</Text>
                    <Text size={12} color={color.sub}>
                      {o.meta}
                    </Text>
                  </View>
                  <Pill title="Review" tone="outline" href="/ReviewVideo" accessibilityLabel={`Review ${o.name}`} style={{ paddingHorizontal: 12 }} />
                </View>
              ))}
            </View>
          )}
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
