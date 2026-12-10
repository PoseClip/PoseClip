import React from 'react';
import { View } from 'react-native';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { SizeRunRow } from './sizeRun';

/**
 * Size-Run rows: size, a horizontal demand bar (oxblood when short), shoppers
 * and stock under it, and a Short / Over / OK flag. Plain Views, no chart library.
 */
export function DemandBars({ rows }: { rows: SizeRunRow[] }) {
  return (
    <View accessibilityRole="list">
      {rows.map((r) => {
        const short = r.flag === 'Short';
        return (
          <View
            key={r.size}
            accessible
            accessibilityLabel={`Size ${r.size}: ${r.shoppers} shoppers looked, ${r.stock} in stock, ${r.flag}`}
            style={{ flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 52, paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: color.line }}
          >
            <Text size={15} style={{ width: 44 }}>
              {r.size}
            </Text>
            <View style={{ flex: 1, gap: 4 }}>
              <View style={{ height: 8, backgroundColor: color.surface }}>
                <View style={{ height: 8, width: `${Math.round(r.share * 100)}%`, backgroundColor: short ? color.oxblood : color.ink }} />
              </View>
              <Text size={12} color={color.sub}>
                {r.shoppers} shoppers · {r.stock} in stock
              </Text>
            </View>
            <Label letterSpacing={1} color={short ? color.oxblood : color.sub} align="right" style={{ width: 76 }}>
              {r.flag}
            </Label>
          </View>
        );
      })}
    </View>
  );
}
