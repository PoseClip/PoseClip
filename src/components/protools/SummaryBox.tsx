import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Text } from '@/theme/Text';
import { color, FontWeight } from '@/theme/tokens';

export interface SummaryLine {
  k: string;
  v: string;
  /** 600 for the total line. */
  weight?: FontWeight;
}

/** Gray rounded box of label / value lines; the last line is usually the bold total. */
export function SummaryBox({ lines, style }: { lines: SummaryLine[]; style?: StyleProp<ViewStyle> }) {
  return (
    <View accessibilityLiveRegion="polite" style={[{ marginHorizontal: 16, padding: 14, borderRadius: 14, backgroundColor: color.surface, gap: 8 }, style]}>
      {lines.map((l) => (
        <View key={l.k} accessible accessibilityLabel={`${l.k}: ${l.v}`} style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 10 }}>
          <Text size={14} weight={l.weight ?? 400} style={{ flexShrink: 1 }}>
            {l.k}
          </Text>
          <Text size={14} weight={l.weight ?? 400} align="right" style={{ flexShrink: 1 }}>
            {l.v}
          </Text>
        </View>
      ))}
    </View>
  );
}
