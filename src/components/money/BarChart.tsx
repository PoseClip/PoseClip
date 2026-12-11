import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { formatUSD } from '@/lib/rules/fees';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface Bar {
  label: string;
  cents: number;
}

export interface BarChartProps {
  data: Bar[];
  /** Height of the tallest bar. */
  height?: number;
  barColor?: string;
  accessibilityLabel: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * Plain vertical bars made of Views (no chart library): amount above, label below.
 * Read by VoiceOver as one summary ("Look 01, $620; Look 07, $195 …").
 */
export function BarChart({ data, height = 96, barColor = color.ink, accessibilityLabel, style }: BarChartProps) {
  const max = Math.max(1, ...data.map((d) => d.cents));
  const summary = data.map((d) => `${d.label}, ${formatUSD(d.cents)}`).join('; ');
  return (
    <View accessible accessibilityRole="image" accessibilityLabel={`${accessibilityLabel}. ${summary}`} style={[{ flexDirection: 'row', alignItems: 'flex-end', gap: 10 }, style]}>
      {data.map((d) => (
        <View key={d.label} style={{ flex: 1, alignItems: 'stretch', gap: 4 }}>
          <Text size={11} color={color.sub} align="center" numberOfLines={1}>
            {formatUSD(d.cents)}
          </Text>
          <View style={{ height, justifyContent: 'flex-end', backgroundColor: color.surface }}>
            <View style={{ height: Math.max(2, Math.round((d.cents / max) * height)), backgroundColor: barColor }} />
          </View>
          <Text size={11} color={color.sub} align="center" numberOfLines={1}>
            {d.label}
          </Text>
        </View>
      ))}
    </View>
  );
}

/** Thin 4–6 pt progress track with a filled part (0–1). Decorative unless labelled. */
export function ProgressBar({ value, fill = color.ink, track = color.line, height = 4, accessibilityLabel, style }: { value: number; fill?: string; track?: string; height?: number; accessibilityLabel?: string; style?: StyleProp<ViewStyle> }) {
  const v = Math.min(1, Math.max(0, value));
  return (
    <View
      accessible={!!accessibilityLabel}
      accessibilityElementsHidden={!accessibilityLabel}
      importantForAccessibility={accessibilityLabel ? 'yes' : 'no-hide-descendants'}
      accessibilityRole={accessibilityLabel ? 'progressbar' : undefined}
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={accessibilityLabel ? { min: 0, max: 100, now: Math.round(v * 100) } : undefined}
      style={[{ height, borderRadius: height / 2, backgroundColor: track, overflow: 'hidden' }, style]}
    >
      <View style={{ width: `${v * 100}%`, height: '100%', borderRadius: height / 2, backgroundColor: fill }} />
    </View>
  );
}
