import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

/** "Sales from looks" bar chart: 120 pt tall, ink bar on the peak, stone on the rest, labels under. */
export function SalesBars({ bars, labels, period, style }: { bars: number[]; labels: string[]; period: string; style?: StyleProp<ViewStyle> }) {
  const peak = bars.indexOf(Math.max(...bars));
  return (
    <View accessibilityLabel="Sales by day" style={[{ marginTop: 20, marginHorizontal: 16 }, style]}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Label>Sales from looks</Label>
        <Label color={color.sub}>{period}</Label>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 6, height: 120, marginTop: 12, borderBottomWidth: 1, borderBottomColor: color.ink }}>
        {bars.map((v, i) => (
          <View
            key={i}
            accessible
            accessibilityLabel={`${labels[i] || `Bar ${i + 1}`}: ${v}% of peak`}
            style={{ flex: 1, height: `${v}%`, backgroundColor: i === peak ? color.ink : color.stone }}
          />
        ))}
      </View>
      <View style={{ flexDirection: 'row', gap: 6, marginTop: 6 }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        {bars.map((_, i) => (
          <Text key={i} size={11} color={color.sub} align="center" style={{ flex: 1 }}>
            {labels[i]}
          </Text>
        ))}
      </View>
    </View>
  );
}
