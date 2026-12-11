import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { RangeSlider } from '@/components/shop';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { HEIGHT_MAX_IN, HEIGHT_MIN_IN, formatHeight } from './fitStore';

export interface MeasurementFieldProps {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  /** Big 26 pt reading, e.g. "5′6″". */
  format?: (v: number) => string;
  /** Optional smaller secondary reading, e.g. "168 cm" (the design shows none). */
  formatSecondary?: (v: number) => string;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
}

/** Eyebrow label, 26 pt light reading (optionally a secondary unit), and a slider: the design's height row. */
export function MeasurementField({ label, value, onChange, min = HEIGHT_MIN_IN, max = HEIGHT_MAX_IN, format = formatHeight, formatSecondary, accessibilityLabel = 'Height in inches', style }: MeasurementFieldProps) {
  return (
    <View style={[{ gap: 8 }, style]}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
        <Label color={color.sub}>{label}</Label>
        <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 8 }} accessibilityLiveRegion="polite">
          <Text size={26} weight={300}>
            {format(value)}
          </Text>
          {formatSecondary ? (
            <Text size={13} color={color.sub}>
              {formatSecondary(value)}
            </Text>
          ) : null}
        </View>
      </View>
      <RangeSlider min={min} max={max} value={value} onChange={onChange} accessibilityLabel={accessibilityLabel} accessibilityValueText={formatSecondary ? `${format(value)}, ${formatSecondary(value)}` : format(value)} style={{ marginVertical: -4 }} />
    </View>
  );
}
