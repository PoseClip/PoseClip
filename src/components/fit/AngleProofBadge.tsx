import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Icon } from '@/ui';
import { Label } from '@/theme/Text';
import { color } from '@/theme/tokens';

/** The 22 pt ink pill with an ember check: "Angle Proof" (Compare, Fit Twins). */
export function AngleProofBadge({ style }: { style?: StyleProp<ViewStyle> }) {
  return (
    <View accessibilityLabel="Angle Proof" style={[{ alignSelf: 'flex-start', height: 22, paddingHorizontal: 8, borderRadius: 11, backgroundColor: color.ink, flexDirection: 'row', alignItems: 'center', gap: 5 }, style]}>
      <Icon name="check" size={11} color={color.ember} strokeWidth={2.4} />
      <Label letterSpacing={1.2} color={color.paper} accessible={false}>
        Angle Proof
      </Label>
    </View>
  );
}
