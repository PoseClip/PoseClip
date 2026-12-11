import React from 'react';
import { View } from 'react-native';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface SizeRunChartProps {
  /** Label above the bars. */
  title: string;
  bars: { label: string; n: number }[];
  /** The highlighted (chosen) bar. */
  selected?: string;
  /** Count that fills the 44 pt bar height. */
  scaleMax?: number;
}

/** "Size run so far": vertical bars with the count above and size below; the chosen size is oxblood. */
export function SizeRunChart({ title, bars, selected, scaleMax = 14 }: SizeRunChartProps) {
  const summary = bars.map((b) => `${b.label} ${b.n}`).join(', ');
  return (
    <View accessible accessibilityLabel={`${title}: ${summary}`} style={{ gap: 6, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 14, backgroundColor: color.surface }}>
      <Label letterSpacing={1.4} color={color.sub}>
        {title}
      </Label>
      <View style={{ flexDirection: 'row', gap: 8, alignItems: 'flex-end', minHeight: 76 }}>
        {bars.map((b) => (
          <View key={b.label} style={{ flex: 1, alignItems: 'center', gap: 4 }}>
            <Text size={11} style={{ fontVariant: ['tabular-nums'] }}>
              {b.n}
            </Text>
            <View style={{ alignSelf: 'stretch', height: Math.max(4, (b.n / scaleMax) * 44), borderRadius: 4, backgroundColor: b.label === selected ? color.oxblood : '#BDB6A8' }} />
            <Text size={11}>{b.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}
