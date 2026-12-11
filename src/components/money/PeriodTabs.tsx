import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { Chip, ChipRow } from '@/ui';

export interface PeriodTabsProps<P extends string> {
  periods: readonly P[];
  value: P;
  onChange: (p: P) => void;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
}

/** Period filter as a radio chip row ("This month · Last month · 90 days"). */
export function PeriodTabs<P extends string>({ periods, value, onChange, accessibilityLabel = 'Period', style }: PeriodTabsProps<P>) {
  return (
    <ChipRow accessibilityLabel={accessibilityLabel} style={style}>
      {periods.map((p) => (
        <Chip key={p} size="s" label={p} selected={p === value} onPress={() => onChange(p)} />
      ))}
    </ChipRow>
  );
}
