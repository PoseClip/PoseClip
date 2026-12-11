import React, { useState } from 'react';
import { View } from 'react-native';
import { Screen, ScreenScroll, Header, Row } from '@/ui';
import { Rise } from '@/motion';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { formatUSD, splitSellerHubSale, SELLER_HUB_FEE, CREATOR_SHARE_OF_FEE } from '@/lib/rules/fees';
import { SwitchRow } from '@/components/settings';
import { PageIntro, SummaryGrid, MoneyBox, MoneyLine, FinePrint, SUMMARY_KPIS, SUMMARY_SALES_CENTS, BEST_SELLERS, pct } from '@/components/live';

/**
 * After the live (design/LiveSummary.dc.html): "How it went".
 * Six KPIs, best sellers, the money box (sale, 20% Seller Hub fee with the co-host's 10%,
 * what you get — all from splitSellerHubSale), the shoppable-replay switch,
 * Promote the replay → /ProPromote, Schedule your next live → /GoLive. Back → /Sellers.
 * No search params. Card processing is not shown, as in the design.
 */
export default function LiveSummaryScreen() {
  const [replay, setReplay] = useState(true);
  const split = splitSellerHubSale(SUMMARY_SALES_CENTS, { creatorDrove: true });
  const money = (c: number) => formatUSD(c, { cents: true });

  return (
    <Screen>
      <ScreenScroll>
        <Header backHref="/Sellers" />
        <Rise>
          <PageIntro eyebrow="Live ended · 47 min" title="How it went" />
          <SummaryGrid items={SUMMARY_KPIS} style={{ marginHorizontal: 16 }} />

          <View style={{ paddingTop: 18, paddingHorizontal: 16 }}>
            <Label color={color.sub} accessibilityRole="header">
              Best sellers
            </Label>
            {BEST_SELLERS.map((p) => (
              <View key={p.name} accessible accessibilityLabel={`${p.name}, ${formatUSD(p.amountCents)}, ${p.sold}`} style={{ minHeight: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, borderBottomWidth: 1, borderBottomColor: color.line, paddingVertical: 6 }}>
                <Text size={15} style={{ flex: 1 }}>
                  {p.name}
                </Text>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text size={15}>{formatUSD(p.amountCents)}</Text>
                  <Text size={12} color={color.sub}>
                    {p.sold}
                  </Text>
                </View>
              </View>
            ))}
          </View>

          <MoneyBox style={{ margin: 16 }}>
            <MoneyLine label="Sales" amount={money(split.saleCents)} />
            <MoneyLine label={`Seller Hub fee (${pct(SELLER_HUB_FEE)})`} amount={`−${money(split.feeCents)}`} />
            <MoneyLine small label={`Includes ${pct(CREATOR_SHARE_OF_FEE)} to @noor.wears, co-host`} amount={money(split.creatorCents)} />
            <MoneyLine total label="You get" amount={money(split.saleCents - split.feeCents)} />
            <FinePrint>Paid out on your usual Friday schedule.</FinePrint>
          </MoneyBox>

          <View style={{ paddingHorizontal: 16, paddingBottom: 16 }}>
            <SwitchRow title="Keep a shoppable replay" detail="Posted to your profile at full price, with the same pieces tagged" value={replay} onValueChange={setReplay} minHeight={56} last />
            <Row title="Promote the replay" href="/ProPromote" />
            <Row title="Schedule your next live" href="/GoLive" />
          </View>
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
