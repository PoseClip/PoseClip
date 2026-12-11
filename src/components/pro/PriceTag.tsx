import React from 'react';
import { View } from 'react-native';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

/** 30 pt light price with a 13 pt gray period beside it: "$29 / month". */
export function PriceTag({ price, per }: { price: string; per: string }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 4, flexWrap: 'wrap' }}>
      <Text size={30} weight={300}>
        {price}
      </Text>
      <Text size={13} color={color.sub}>
        {per}
      </Text>
    </View>
  );
}
