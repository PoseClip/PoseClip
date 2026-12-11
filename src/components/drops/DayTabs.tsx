import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Press } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface WeekDay {
  dow: string;
  n: number;
}

/**
 * Seven equal day tabs (design/RunwayWeek): 54 pt tall, 12 pt radius,
 * weekday over a light date number; the chosen day is filled ink.
 */
export function DayTabs({ days, value, onChange, accessibilityLabel = 'Day', style }: { days: readonly WeekDay[]; value: number; onChange: (i: number) => void; accessibilityLabel?: string; style?: StyleProp<ViewStyle> }) {
  return (
    <View accessibilityRole="tablist" accessibilityLabel={accessibilityLabel} style={[{ flexDirection: 'row', paddingVertical: 10, paddingHorizontal: 12, gap: 4 }, style]}>
      {days.map((d, i) => {
        const on = value === i;
        return (
          <Press
            key={`${d.dow}${d.n}`}
            accessibilityRole="tab"
            accessibilityLabel={`${d.dow} ${d.n}`}
            accessibilityState={{ selected: on }}
            haptic="selection"
            onPress={() => onChange(i)}
            style={{
              flex: 1,
              height: 54,
              borderRadius: 12,
              borderWidth: 1,
              borderColor: on ? color.ink : color.line,
              backgroundColor: on ? color.ink : 'transparent',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text size={11} letterSpacing={1} uppercase color={on ? color.paper : color.ink}>
              {d.dow}
            </Text>
            <Text size={18} weight={300} lineHeight={1.1} color={on ? color.paper : color.ink}>
              {d.n}
            </Text>
          </Press>
        );
      })}
    </View>
  );
}
