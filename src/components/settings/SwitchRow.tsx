import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { Row, Switch } from '@/ui';

export interface SwitchRowProps {
  title: string;
  detail?: string;
  value: boolean;
  onValueChange: (next: boolean) => void;
  /** Defaults to the title, as the design's aria-label does. */
  accessibilityLabel?: string;
  last?: boolean;
  minHeight?: number;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

/** A settings Row whose right control is the design's 48 × 28 switch. */
export function SwitchRow({ title, detail, value, onValueChange, accessibilityLabel, last, minHeight, disabled, style }: SwitchRowProps) {
  return <Row title={title} detail={detail} last={last} minHeight={minHeight} style={style} right={<Switch value={value} onValueChange={onValueChange} accessibilityLabel={accessibilityLabel ?? title} disabled={disabled} />} />;
}
