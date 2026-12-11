import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { splitHms } from './useTicker';

/**
 * The drop countdown box (design/DropLive): three equal cells, Hours · Min · Sec,
 * 30 pt light numbers in an ink-outlined grid. Pass the seconds left; tick it with useCountdown.
 */
export function Countdown({ seconds, style }: { seconds: number; style?: StyleProp<ViewStyle> }) {
  const t = splitHms(seconds);
  const cells: [string, string][] = [
    [t.hh, 'Hours'],
    [t.mm, 'Min'],
    [t.ss, 'Sec'],
  ];
  return (
    <View
      accessible
      accessibilityRole="timer"
      accessibilityLabel={`Drops in ${t.h} hours, ${t.m} minutes, ${t.s} seconds`}
      style={[{ borderWidth: 1, borderColor: color.ink, flexDirection: 'row' }, style]}
    >
      {cells.map(([n, label], i) => (
        <View key={label} style={{ flex: 1, paddingVertical: 12, alignItems: 'center', borderRightWidth: i < 2 ? 1 : 0, borderRightColor: color.ink }}>
          {/* The design's line boxes: 30 px Jost at its normal 1.44 line height, and the unit in a 16 px (23 pt) line, so each cell is ~91 pt tall. */}
          <Text size={30} weight={300} lineHeight={1.44} style={{ fontVariant: ['tabular-nums'] }}>
            {n}
          </Text>
          <Label color={color.sub} lineHeight={2.1}>
            {label}
          </Label>
        </View>
      ))}
    </View>
  );
}
