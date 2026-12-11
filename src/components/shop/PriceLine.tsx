import React from 'react';
import { StyleProp, TextStyle, View, ViewStyle } from 'react-native';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { formatUSD } from '@/lib/rules/fees';

export interface PriceLineProps {
  priceCents: number;
  /** Earlier price, drawn struck through before the current one. */
  compareAtCents?: number;
  /** Point size of the price. The product title row uses 20, tiles 15. */
  size?: number;
  weight?: 300 | 400 | 500 | 600;
  color?: string;
  /** Always show cents (default: only when the amount has cents). */
  cents?: boolean;
  align?: TextStyle['textAlign'];
  style?: StyleProp<ViewStyle>;
}

/** A price from integer cents, formatted by the fees rules ("$520", "$1,240.50"). */
export function PriceLine({ priceCents, compareAtCents, size = 20, weight = 400, color: c = color.ink, cents, align, style }: PriceLineProps) {
  const current = formatUSD(priceCents, cents === undefined ? {} : { cents });
  const was = compareAtCents !== undefined && compareAtCents > priceCents ? formatUSD(compareAtCents, cents === undefined ? {} : { cents }) : null;
  return (
    <View accessibilityLabel={was ? `${current}, was ${was}` : current} style={[{ flexDirection: 'row', alignItems: 'baseline', gap: 6, justifyContent: align === 'right' ? 'flex-end' : align === 'center' ? 'center' : 'flex-start' }, style]}>
      {was ? (
        <Text size={Math.max(11, Math.round(size * 0.7))} color={color.sub} style={{ textDecorationLine: 'line-through' }} accessible={false}>
          {was}
        </Text>
      ) : null}
      <Text size={size} weight={weight} color={c} letterSpacing={0.3} accessible={false}>
        {current}
      </Text>
    </View>
  );
}
