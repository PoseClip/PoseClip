import React from 'react';
import { View } from 'react-native';
import { Press } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface StepperRowProps {
  label: string;
  value: string;
  onLess: () => void;
  onMore: () => void;
}

/** A 56 pt row: tracked label over a 22 pt light value, with 40 pt round − and + buttons. */
export function StepperRow({ label, value, onLess, onMore }: StepperRowProps) {
  const btn = { width: 40, height: 40, borderRadius: 20, borderWidth: 1, borderColor: color.ink, alignItems: 'center', justifyContent: 'center' } as const;
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 56, borderBottomWidth: 1, borderBottomColor: color.line }}>
      <View style={{ gap: 2, flexShrink: 1 }} accessible accessibilityLabel={`${label}: ${value}`}>
        <Label letterSpacing={1.4} color={color.sub}>
          {label}
        </Label>
        <Text size={22} weight={300} accessibilityLiveRegion="polite">
          {value}
        </Text>
      </View>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Press accessibilityLabel="Less" accessibilityHint={label} haptic="selection" onPress={onLess} style={btn}>
          <Text size={18}>−</Text>
        </Press>
        <Press accessibilityLabel="More" accessibilityHint={label} haptic="selection" onPress={onMore} style={btn}>
          <Text size={18}>+</Text>
        </Press>
      </View>
    </View>
  );
}
