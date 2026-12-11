import React from 'react';
import { View } from 'react-native';
import { Press } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

/**
 * One radio row from the Report sheet: 14 pt label, 46 pt tall, hairline
 * below, and the 20 pt dot that fills with a 6 pt oxblood ring when picked.
 */
export function ReasonRow({ label, selected, onPress, last }: { label: string; selected: boolean; onPress: () => void; last?: boolean }) {
  return (
    <Press
      accessibilityRole="radio"
      accessibilityLabel={label}
      accessibilityState={{ checked: selected, selected }}
      pressScale={1}
      onPress={onPress}
      style={{ minHeight: 46, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, borderBottomWidth: last ? 0 : 1, borderBottomColor: color.line, paddingVertical: 4 }}
    >
      <Text size={14} style={{ flex: 1 }}>
        {label}
      </Text>
      <View style={{ width: 20, height: 20, borderRadius: 10, borderWidth: selected ? 6 : 1.5, borderColor: selected ? color.oxblood : color.muted }} />
    </Press>
  );
}
