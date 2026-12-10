import React, { useMemo, useState } from 'react';
import { View } from 'react-native';
import { Screen, ScreenScroll, Header, ScreenTitle, Button, BottomBar } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { creatorPayReleaseDate, splitSellerHubSale } from '@/lib/rules/fees';
import { INSTANT_TRANSFER_RATE, KeyValue, MoneyHero, ProgressBar, daysBetween, instantTransferFee, maskAccount, pct, shortDay, usd } from '@/components/money';

/**
 * PayoutTimeline (design/PayoutTimeline.dc.html) · "Paid per order".
 * Each order's creator commission (10% of the sale, from splitSellerHubSale) is released the
 * day its return window closes (creatorPayReleaseDate). Rows show the commission, the close
 * date and a bar for how far through its window the order is. "Instant to debit card · 1.5%"
 * sends today's released money to the debit card (local state, fee from instantTransferFee).
 * Back → /CreatorEarnings. No search params. Sample dates are anchored to the design's "today".
 */

const TODAY = new Date(2026, 11, 5);
const BANK = maskAccount('Chase', '2290');
const DEBIT = maskAccount('Visa debit', '4242');

interface SampleOrder {
  piece: string;
  id: string;
  saleCents: number;
  delivered: Date;
  windowDays: number;
  returned?: Date;
}

const ORDERS: SampleOrder[] = [
  { piece: 'Soft-shoulder blazer', id: 'PC-48213', saleCents: 52_000, delivered: new Date(2026, 10, 21), windowDays: 14 },
  { piece: 'Penny loafer', id: 'PC-48190', saleCents: 32_500, delivered: new Date(2026, 10, 21), windowDays: 14 },
  { piece: 'Pleated trouser', id: 'PC-48244', saleCents: 34_000, delivered: new Date(2026, 10, 25), windowDays: 14 },
  { piece: 'Cotton tee', id: 'PC-48301', saleCents: 6_500, delivered: new Date(2026, 11, 1), windowDays: 20 },
  { piece: 'Wool overcoat', id: 'PC-48117', saleCents: 89_000, delivered: new Date(2026, 10, 18), windowDays: 30, returned: new Date(2026, 11, 2) },
];

type Status = 'released' | 'pending' | 'returned';

function view(o: SampleOrder) {
  const commission = splitSellerHubSale(o.saleCents, { creatorDrove: true }).creatorCents;
  const release = creatorPayReleaseDate(o.delivered, o.windowDays);
  const left = daysBetween(TODAY, release);
  const total = daysBetween(o.delivered, release);
  const status: Status = o.returned ? 'returned' : left <= 0 ? 'released' : 'pending';
  const meta =
    status === 'returned' && o.returned
      ? `${o.id} · returned ${shortDay(o.returned)}`
      : left === 0
        ? `${o.id} · window closed today`
        : left < 0
          ? `${o.id} · window closed ${shortDay(release)}`
          : `${o.id} · closes ${shortDay(release)}`;
  const st = status === 'returned' ? 'Returned · never paid' : status === 'released' ? 'Released' : `In ${left} ${left === 1 ? 'day' : 'days'}`;
  const progress = status === 'pending' ? Math.max(0, (total - left) / total) : 1;
  return { ...o, commission, release, left, status, meta, st, progress };
}

const STATUS_COLOR: Record<Status, { amt: string; st: string; bar: string }> = {
  released: { amt: color.ink, st: '#2E6B3A', bar: '#2E6B3A' },
  pending: { amt: color.ink, st: color.sub, bar: color.ink },
  returned: { amt: color.muted, st: color.oxblood, bar: color.lineStrong },
};

export default function PayoutTimelineScreen() {
  const [sent, setSent] = useState(false);
  const rows = useMemo(() => ORDERS.map(view), []);
  const today = rows.filter((r) => r.status === 'released' && r.left === 0);
  const todayCents = today.reduce((a, r) => a + r.commission, 0);
  const afterFee = todayCents - instantTransferFee(todayCents);

  const rules: [string, string][] = [
    ['When', 'The day each order’s return window closes'],
    ['To your bank', 'Next business day, free'],
    ['To your debit card', `In minutes, ${pct(INSTANT_TRANSFER_RATE)}`],
    ['Returns', 'Never charged back after release'],
  ];

  return (
    <Screen>
      <Header backHref="/CreatorEarnings" />
      <ScreenScroll bottomBar={100}>
        <Rise>
          <ScreenTitle title="Paid per order" right={<Label color={color.sub}>Creator</Label>} />
          <View style={{ paddingTop: 14, paddingHorizontal: 16, gap: 14 }}>
            <MoneyHero
              size={40}
              radius={14}
              padding={14}
              eyebrow="Released today"
              eyebrowColor={color.ember}
              lineColor="#CFCFCA"
              amount={usd(todayCents)}
              line={
                sent
                  ? `On your ${DEBIT} now. ${usd(afterFee)} after the ${pct(INSTANT_TRANSFER_RATE)} fee.`
                  : `${today.length} orders closed their return window today · to ${BANK} tomorrow, free`
              }
            />
            <Text size={13} lineHeight={1.5} color={color.sub}>
              Each order’s commission is released the day its return window closes. No waiting for a monthly date, and nothing is taken back later, because returns happen before release.
            </Text>
            <Label color={color.sub}>Your orders</Label>
            <View>
              {rows.map((r) => {
                const c = STATUS_COLOR[r.status];
                return (
                  <View key={r.id} accessible accessibilityLabel={`${r.piece}, ${r.status === 'returned' ? '' : 'plus '}${usd(r.commission)}. ${r.meta}. ${r.st}`} style={{ paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: color.line, gap: 4 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 10 }}>
                      <Text size={14} weight={500} style={{ flexShrink: 1 }}>
                        {r.piece}
                      </Text>
                      <Text size={14} color={c.amt} align="right">
                        {(r.status === 'returned' ? '' : '+') + usd(r.commission)}
                      </Text>
                    </View>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 10 }}>
                      <Text size={12} color={color.sub} style={{ flexShrink: 1 }}>
                        {r.meta}
                      </Text>
                      <Text size={12} color={c.st} align="right">
                        {r.st}
                      </Text>
                    </View>
                    <ProgressBar value={r.progress} fill={c.bar} style={{ marginTop: 4 }} />
                  </View>
                );
              })}
            </View>
            <View style={{ padding: 14, borderRadius: 14, backgroundColor: color.surface, gap: 8 }}>
              {rules.map(([k, v]) => (
                <KeyValue key={k} k={k} v={v} />
              ))}
            </View>
          </View>
        </Rise>
      </ScreenScroll>
      <BottomBar line={false} style={{ paddingTop: 14, paddingHorizontal: 16 }}>
        <Button title={sent ? 'Sent to debit card ✓' : `Instant to debit card · ${pct(INSTANT_TRANSFER_RATE)}`} onPress={() => setSent(true)} haptic={sent ? undefined : 'light'} accessibilityState={{ disabled: sent }} />
      </BottomBar>
    </Screen>
  );
}
