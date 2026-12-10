import React from 'react';
import { View } from 'react-native';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

/** Thin ink progress bar with a live "Importing 70 pieces · 40%" line above it. */
export function ImportProgress({ progress, label }: { progress: number; label: string }) {
  const p = Math.max(0, Math.min(1, progress));
  const pctText = `${Math.round(p * 100)}%`;
  return (
    <View accessible accessibilityRole="progressbar" accessibilityLabel={label} accessibilityValue={{ min: 0, max: 100, now: Math.round(p * 100) }} style={{ gap: 6, marginBottom: 10 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Text size={12} color={color.sub} accessibilityLiveRegion="polite">
          {label}
        </Text>
        <Text size={12} color={color.sub}>
          {pctText}
        </Text>
      </View>
      <View style={{ height: 3, borderRadius: 2, backgroundColor: color.line, overflow: 'hidden' }}>
        <View style={{ width: `${p * 100}%`, height: 3, backgroundColor: color.ink }} />
      </View>
    </View>
  );
}
