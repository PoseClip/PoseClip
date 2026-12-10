import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { color } from '@/theme/tokens';

/**
 * The toned block the design draws where a product photo would be
 * (sample photos are not included). Optionally with the dark stage strip at the bottom.
 */
export function Swatch({ width, height, radius = 0, tone = color.stone, stage, style, children }: { width?: number | `${number}%`; height: number; radius?: number; tone?: string; stage?: boolean; style?: StyleProp<ViewStyle>; children?: React.ReactNode }) {
  return (
    <View accessible={false} importantForAccessibility="no-hide-descendants" style={[{ width: width ?? '100%', height, borderRadius: radius, backgroundColor: tone, overflow: 'hidden' }, style]}>
      {stage ? <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '17%', backgroundColor: color.darkStage }} /> : null}
      {children}
    </View>
  );
}
