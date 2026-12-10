import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { ChipRow, Press } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface SizePickerProps {
  sizes: readonly string[];
  value: string | null;
  onChange: (size: string) => void;
  /** Sizes that can't be chosen right now (sold out). Drawn faint, still announced. */
  unavailable?: readonly string[];
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * The product size grid: equal-width 44 pt radio cells with an 8 pt radius,
 * ink when chosen. Cells sit 8 pt apart (ChipRow) so hit areas never overlap.
 */
export function SizePicker({ sizes, value, onChange, unavailable = [], accessibilityLabel = 'Size', style }: SizePickerProps) {
  return (
    <ChipRow accessibilityLabel={accessibilityLabel} style={style}>
      {sizes.map((label) => {
        const on = value === label;
        const out = unavailable.includes(label);
        return (
          <Press
            key={label}
            accessibilityRole="radio"
            accessibilityLabel={out ? `${label}, sold out` : label}
            accessibilityState={{ selected: on, checked: on }}
            disabled={out}
            haptic="selection"
            onPress={() => onChange(label)}
            style={{
              flex: 1,
              flexBasis: 0,
              minWidth: 44,
              height: 44,
              borderRadius: 8,
              borderWidth: 1,
              borderColor: on ? color.ink : color.lineStrong,
              backgroundColor: on ? color.ink : 'transparent',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text size={13} color={on ? color.paper : color.ink} numberOfLines={1}>
              {label}
            </Text>
          </Press>
        );
      })}
    </ChipRow>
  );
}
