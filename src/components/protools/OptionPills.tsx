import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Chip } from '@/ui';
import { color } from '@/theme/tokens';

export interface OptionPillsProps {
  options: string[];
  value: number;
  onChange: (index: number) => void;
  accessibilityLabel: string;
  /** Equal-width grid with this many columns; omit to wrap. */
  columns?: number;
  /** ink = every pill outlined in ink (Placements, SponsorPose); quiet = lineStrong outline. */
  outline?: 'ink' | 'quiet';
  /** 40 pt (default for grids) or 34 pt pills. Hit areas still reach 44 pt. */
  height?: 34 | 40;
  /** Uppercase tracked text (IndieLabels slots). */
  uppercase?: boolean;
  style?: StyleProp<ViewStyle>;
}

/** A radio group of pills, built on the kit Chip, laid out as a wrapping row or an equal-width grid. */
export function OptionPills({ options, value, onChange, accessibilityLabel, columns, outline = 'quiet', height = columns ? 40 : 34, uppercase, style }: OptionPillsProps) {
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={accessibilityLabel} style={[{ flexDirection: 'row', flexWrap: 'wrap', columnGap: columns ? 6 : 8, rowGap: 10 }, style]}>
      {options.map((o, i) => {
        const on = i === value;
        const chip = (
          <Chip
            key={o}
            label={uppercase ? o.toUpperCase() : o}
            accessibilityLabel={o}
            selected={on}
            onPress={() => onChange(i)}
            style={{ height, borderRadius: height / 2, borderColor: outline === 'ink' || on ? color.ink : color.lineStrong, paddingHorizontal: 14 }}
          />
        );
        return columns ? (
          <View key={o} style={{ width: `${(100 - columns * 2) / columns}%`, flexGrow: 1 }}>
            {chip}
          </View>
        ) : (
          chip
        );
      })}
    </View>
  );
}
