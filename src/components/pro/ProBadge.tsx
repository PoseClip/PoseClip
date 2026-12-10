import React from 'react';
import { View } from 'react-native';
import { Label } from '@/theme/Text';
import { color } from '@/theme/tokens';

/** The oxblood PRO pill (20 pt tall, 11 pt medium tracked). */
export function ProBadge() {
  return (
    <View accessibilityLabel="Pro" style={{ height: 20, paddingHorizontal: 8, borderRadius: 10, backgroundColor: color.oxblood, justifyContent: 'center' }}>
      <Label weight={500} letterSpacing={1.2} color={color.paper} lineHeight={1}>
        PRO
      </Label>
    </View>
  );
}
