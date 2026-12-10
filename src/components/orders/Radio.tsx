import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Press } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

/** The design's 20 pt radio dot: a 6 pt ink ring when picked, a 1.5 pt muted ring otherwise. */
export function RadioDot({ on, accent = color.ink }: { on: boolean; accent?: string }) {
  return <View accessible={false} style={{ width: 20, height: 20, borderRadius: 10, borderWidth: on ? 6 : 1.5, borderColor: on ? accent : color.muted }} />;
}

export interface OptionRowProps {
  name: string;
  /** 12 pt line under the name. */
  sub?: string;
  /** Color of the sub line (PaymentDeclined's "Declined just now" is oxblood). */
  subColor?: string;
  /** Right-aligned value ("Free", "$18", "Original payment"). */
  value?: string;
  /** Smaller, gray right value (ReturnRequest's refund notes). */
  valueSize?: number;
  valueColor?: string;
  selected: boolean;
  onPress: () => void;
  /** Where the dot sits: left (Checkout, ReturnRequest) or right (PaymentDeclined, CancelOrder). */
  dot?: 'left' | 'right';
  minHeight?: number;
  last?: boolean;
  style?: StyleProp<ViewStyle>;
}

/** One option in a checkout radiogroup: full-width row, hairline below, 20 pt dot. */
export function OptionRow({ name, sub, subColor = color.sub, value, valueSize = 15, valueColor = color.ink, selected, onPress, dot = 'left', minHeight = 56, last, style }: OptionRowProps) {
  return (
    <Press
      accessibilityRole="radio"
      accessibilityLabel={[name, sub, value].filter(Boolean).join(', ')}
      accessibilityState={{ selected, checked: selected }}
      pressScale={1}
      onPress={onPress}
      style={[{ minHeight, flexDirection: 'row', alignItems: 'center', gap: 12, borderBottomWidth: last ? 0 : 1, borderBottomColor: color.line, paddingVertical: 6 }, style]}
    >
      {dot === 'left' ? <RadioDot on={selected} /> : null}
      <View style={{ flex: 1, gap: 1 }}>
        <Text size={15}>{name}</Text>
        {sub ? (
          <Text size={12} color={subColor}>
            {sub}
          </Text>
        ) : null}
      </View>
      {value ? (
        <Text size={valueSize} color={valueColor}>
          {value}
        </Text>
      ) : null}
      {dot === 'right' ? <RadioDot on={selected} /> : null}
    </Press>
  );
}
