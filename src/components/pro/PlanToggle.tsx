import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Press } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { CYCLE_OPTIONS, Cycle } from './pro';

/** Monthly / Yearly billing radio: two 36 pt pills on a surface track (radius 22). */
export function PlanToggle({ value, onChange, style }: { value: Cycle; onChange: (c: Cycle) => void; style?: StyleProp<ViewStyle> }) {
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel="Billing" style={[{ flexDirection: 'row', gap: 4, marginHorizontal: 16, marginBottom: 12, padding: 4, borderRadius: 22, backgroundColor: color.surface }, style]}>
      {CYCLE_OPTIONS.map((c) => {
        const on = c.id === value;
        return (
          <Press
            key={c.id}
            accessibilityRole="radio"
            accessibilityState={{ selected: on, checked: on }}
            onPress={() => onChange(c.id)}
            style={{ flex: 1, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: on ? color.ink : 'transparent' }}
          >
            <Text size={12} color={on ? color.paper : color.ink}>
              {c.label}
            </Text>
          </Press>
        );
      })}
    </View>
  );
}
