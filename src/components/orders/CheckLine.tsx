import React from 'react';
import { View } from 'react-native';
import { Press } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { Swatch } from './Swatch';

export interface CheckLineProps {
  name: string;
  variant?: string;
  price: string;
  tone?: string;
  checked: boolean;
  onChange: (next: boolean) => void;
  last?: boolean;
}

/** A piece you can tick for return: 22 pt box at the left, 56 × 70 toned block, name, variant and price. */
export function CheckLine({ name, variant, price, tone = color.stone, checked, onChange, last }: CheckLineProps) {
  return (
    <Press
      accessibilityRole="checkbox"
      accessibilityLabel={`${name}${variant ? `, ${variant}` : ''}, ${price}`}
      accessibilityState={{ checked }}
      pressScale={1}
      onPress={() => onChange(!checked)}
      style={{ minHeight: 86, flexDirection: 'row', alignItems: 'center', gap: 12, borderBottomWidth: last ? 0 : 1, borderBottomColor: color.line, paddingVertical: 8 }}
    >
      <View style={{ width: 22, height: 22, borderRadius: 6, borderWidth: checked ? 0 : 1.5, borderColor: color.muted, backgroundColor: checked ? color.ink : 'transparent', alignItems: 'center', justifyContent: 'center' }}>
        {checked ? (
          <Text size={13} color={color.paper} lineHeight={1}>
            ✓
          </Text>
        ) : null}
      </View>
      <Swatch width={56} height={70} tone={tone} />
      <View style={{ flex: 1, gap: 2 }}>
        <Text size={15}>{name}</Text>
        {variant ? (
          <Text size={12} color={color.sub}>
            {variant}
          </Text>
        ) : null}
      </View>
      <Text size={15}>{price}</Text>
    </Press>
  );
}
