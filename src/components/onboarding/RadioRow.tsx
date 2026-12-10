import React from 'react';
import { View } from 'react-native';
import { Press } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface RadioRowProps {
  label: string;
  detail?: string;
  selected: boolean;
  onPress: () => void;
  minHeight?: number;
  last?: boolean;
}

/** Radio row with a 22 pt dot on the right (ParentApprove "Confirm you’re an adult"). */
export function RadioRow({ label, detail, selected, onPress, minHeight = 60, last }: RadioRowProps) {
  return (
    <Press
      accessibilityRole="radio"
      accessibilityLabel={detail ? `${label}. ${detail}` : label}
      accessibilityState={{ checked: selected, selected }}
      pressScale={1}
      onPress={onPress}
      style={{ minHeight, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, borderBottomWidth: last ? 0 : 1, borderBottomColor: color.line, paddingVertical: 8 }}
    >
      <View style={{ flex: 1, gap: 2 }}>
        <Text size={15}>{label}</Text>
        {detail ? (
          <Text size={12} color={color.sub}>
            {detail}
          </Text>
        ) : null}
      </View>
      <View style={{ width: 22, height: 22, borderRadius: 11, borderWidth: 1.5, borderColor: selected ? color.ink : color.stone, alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: selected ? color.ink : 'transparent' }} />
      </View>
    </Press>
  );
}
