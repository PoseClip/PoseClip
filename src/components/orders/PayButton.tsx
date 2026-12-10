import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { Press } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface PayButtonProps {
  label: string;
  /** Printed at the right in 16 pt ("$860"). Without it the label is centered. */
  amount?: string;
  href?: Href;
  onPress?: () => void;
  /** Gray, non-actionable look ("Choose a piece"). Still announces as disabled. */
  disabled?: boolean;
  /** Outline instead of ink fill (Keep order). Oxblood outline for destructive. */
  variant?: 'filled' | 'outline' | 'oxbloodOutline';
  height?: number;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
}

/** The 54 pt checkout pill: tracked label at the left, amount at the right ("Checkout · $860"). */
export function PayButton({ label, amount, href, onPress, disabled, variant = 'filled', height = 54, accessibilityLabel, style }: PayButtonProps) {
  const router = useRouter();
  const fill = variant === 'filled';
  const bg = disabled ? '#EDEDEA' : fill ? color.ink : 'transparent';
  const fg = disabled ? color.placeholder : fill ? color.paper : variant === 'oxbloodOutline' ? color.oxblood : color.ink;
  const border = fill ? undefined : variant === 'oxbloodOutline' ? color.oxblood : color.ink;
  return (
    <Press
      accessibilityLabel={accessibilityLabel ?? (amount ? `${label}, ${amount}` : label)}
      accessibilityState={{ disabled: !!disabled }}
      onPress={() => {
        if (disabled) return;
        onPress?.();
        if (href) router.push(href);
      }}
      style={[
        { height, borderRadius: height / 2, backgroundColor: bg, borderWidth: border ? 1 : 0, borderColor: border, flexDirection: 'row', alignItems: 'center', justifyContent: amount ? 'space-between' : 'center', paddingHorizontal: amount ? 22 : 20 },
        style,
      ]}
    >
      <Label letterSpacing={2} color={fg}>
        {label}
      </Label>
      {amount ? (
        <Text size={16} letterSpacing={0.3} color={fg}>
          {amount}
        </Text>
      ) : null}
    </Press>
  );
}
