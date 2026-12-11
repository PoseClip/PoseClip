import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Chip } from '@/ui';

export interface ChipGridOption<K extends string> {
  key: K;
  label: string;
}

export interface ChipGridProps<K extends string> {
  options: ChipGridOption<K>[];
  value: K | null;
  onChange: (key: K) => void;
  accessibilityLabel: string;
  /** Chip height: 38 (SignUp), 40 (PrivacyChoices) or 44 (parent screens). */
  height?: number;
  gap?: number;
  style?: StyleProp<ViewStyle>;
}

/** Equal-width radio chips in one row (the design's `grid-template-columns: repeat(n, 1fr)`). */
export function ChipGrid<K extends string>({ options, value, onChange, accessibilityLabel, height = 38, gap = 6, style }: ChipGridProps<K>) {
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={accessibilityLabel} style={[{ flexDirection: 'row', gap }, style]}>
      {options.map((o) => (
        <Chip key={o.key} label={o.label} selected={value === o.key} onPress={() => onChange(o.key)} style={{ flex: 1, height, borderRadius: height / 2, paddingHorizontal: 4 }} />
      ))}
    </View>
  );
}
