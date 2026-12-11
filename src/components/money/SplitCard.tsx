import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { CREATOR_SHARE_OF_FEE, POSECLIP_SHARE_OF_FEE, SELLER_HUB_FEE, formatUSD, splitSellerHubSale } from '@/lib/rules/fees';
import { color } from '@/theme/tokens';
import { KeyValue } from './LedgerRow';
import { cardFeeLabel, minus, pct } from './format';

export interface SplitCardProps {
  saleCents: number;
  /** A creator's look drove the sale (10% creator + 10% POSECLIP) or it was found by search (POSECLIP keeps 20%). */
  creatorDrove: boolean;
  style?: StyleProp<ViewStyle>;
}

/** Sale → creator → POSECLIP → card processing → "You get", from splitSellerHubSale. */
export function SplitCard({ saleCents, creatorDrove, style }: SplitCardProps) {
  const s = splitSellerHubSale(saleCents, { creatorDrove });
  const rows: [string, string][] = creatorDrove
    ? [
        ['Sale', formatUSD(s.saleCents)],
        [`Creator (${pct(CREATOR_SHARE_OF_FEE)})`, minus(s.creatorCents, {})],
        [`POSECLIP (${pct(POSECLIP_SHARE_OF_FEE)})`, minus(s.poseclipCents, {})],
        [`Card processing (${cardFeeLabel()})`, minus(s.cardProcessingCents, {})],
      ]
    : [
        ['Sale', formatUSD(s.saleCents)],
        [`POSECLIP (${pct(SELLER_HUB_FEE)}) · no creator to pay`, minus(s.poseclipCents, {})],
        [`Card processing (${cardFeeLabel()})`, minus(s.cardProcessingCents, {})],
      ];
  return (
    <View accessibilityLiveRegion="polite" style={[{ padding: 14, borderRadius: 14, backgroundColor: color.surface, gap: 8 }, style]}>
      {rows.map(([k, v]) => (
        <KeyValue key={k} k={k} v={v} />
      ))}
      <KeyValue k="You get" v={formatUSD(s.designerNetCents)} weight={600} />
    </View>
  );
}
