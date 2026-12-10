import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface SponsorLabelProps {
  /**
   * paid: the white "Paid partnership" tag on a live (24 pt, 4 pt corners, 11 pt medium).
   * sponsored: the white-outline "SPONSORED · HALDEN" pill on an in-feed ad (24 pt, 11 pt tracked uppercase).
   */
  variant: 'paid' | 'sponsored';
  /** Copy, exactly as the design writes it: "Paid partnership", "Sponsored · Halden". */
  label: string;
  style?: StyleProp<ViewStyle>;
}

/** The disclosure label every paid placement must carry. */
export function SponsorLabel({ variant, label, style }: SponsorLabelProps) {
  if (variant === 'paid') {
    return (
      <View accessibilityLabel={label} style={[{ height: 24, paddingHorizontal: 9, borderRadius: 4, backgroundColor: 'rgba(255,255,255,.92)', justifyContent: 'center' }, style]}>
        <Text size={11} weight={500} color={color.ink} numberOfLines={1}>
          {label}
        </Text>
      </View>
    );
  }
  return (
    <View accessibilityLabel={label} style={[{ height: 24, paddingHorizontal: 10, borderRadius: 12, borderWidth: 1, borderColor: 'rgba(255,255,255,.8)', justifyContent: 'center' }, style]}>
      <Label letterSpacing={1.4} color={color.paper} numberOfLines={1}>
        {label}
      </Label>
    </View>
  );
}
