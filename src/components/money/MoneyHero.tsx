import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface MoneyHeroProps {
  /** Tracked label above the amount ("Next payout · Friday, Dec 11"). */
  eyebrow: string;
  /** Already formatted with formatUSD. */
  amount: string;
  /** Line under the amount. */
  line?: string;
  eyebrowColor?: string;
  lineColor?: string;
  /** Amount size: 36 (Payouts) or 40 (PayoutTimeline). */
  size?: number;
  /** 0 for the square Payouts card, 14 for the rounded timeline card. */
  radius?: number;
  padding?: number;
  style?: StyleProp<ViewStyle>;
}

/** Ink card with a big light dollar amount, as on Payouts and PayoutTimeline. */
export function MoneyHero({ eyebrow, amount, line, eyebrowColor = color.stone, lineColor = color.stone, size = 36, radius = 0, padding = 16, style }: MoneyHeroProps) {
  return (
    <View accessible accessibilityLabel={[eyebrow, amount, line].filter(Boolean).join('. ')} style={[{ padding, borderRadius: radius, backgroundColor: color.ink, gap: 4 }, style]}>
      <Label color={eyebrowColor}>{eyebrow}</Label>
      <Text size={size} weight={300} lineHeight={size >= 40 ? 1 : 1.15} color={color.paper}>
        {amount}
      </Text>
      {line ? (
        <Text size={size >= 40 ? 13 : 12} color={lineColor} accessibilityLiveRegion="polite">
          {line}
        </Text>
      ) : null}
    </View>
  );
}
