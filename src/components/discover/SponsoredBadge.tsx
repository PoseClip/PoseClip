import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Label } from '@/theme/Text';
import { color } from '@/theme/tokens';

/** Oxblood outline pill that marks paid placements: "Sponsored · in your size", "Sponsored · Maison Verre". */
export function SponsoredBadge({ label, height = 18, style }: { label: string; height?: number; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ alignSelf: 'flex-start', height, paddingHorizontal: height >= 20 ? 8 : 7, borderRadius: height / 2, borderWidth: 1, borderColor: color.oxblood, alignItems: 'center', justifyContent: 'center' }, style]}>
      <Label letterSpacing={1} color={color.oxblood}>
        {label}
      </Label>
    </View>
  );
}
