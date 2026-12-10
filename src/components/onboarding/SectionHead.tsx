import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { Label } from '@/theme/Text';
import { color } from '@/theme/tokens';

/** 11 pt tracked medium section heading in `sub` (the h2 on the parent/privacy screens). */
export function SectionHead({ children, style }: { children: string; style?: StyleProp<ViewStyle> }) {
  return (
    <Label weight={500} color={color.sub} accessibilityRole="header" style={[{ marginBottom: 4 }, style]}>
      {children}
    </Label>
  );
}
