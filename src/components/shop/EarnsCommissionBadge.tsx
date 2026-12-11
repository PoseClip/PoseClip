import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Icon } from '@/ui';
import { Label } from '@/theme/Text';
import { color } from '@/theme/tokens';

/**
 * "Earns commission": shown next to every piece with a paid tag. There is no
 * prop to hide it; the label is required by the product rules and the design
 * ("Shared links keep the 'Earns commission' label on looks with paid tags").
 */
export function EarnsCommissionBadge({ onDark, style }: { onDark?: boolean; style?: StyleProp<ViewStyle> }) {
  const fg = onDark ? color.darkText : color.sub;
  return (
    <View accessibilityLabel="Earns commission" style={[{ flexDirection: 'row', alignItems: 'center', gap: 4 }, style]}>
      <Icon name="tag" size={11} color={fg} strokeWidth={1.6} />
      <Label letterSpacing={1} color={fg} accessible={false}>
        Earns commission
      </Label>
    </View>
  );
}
