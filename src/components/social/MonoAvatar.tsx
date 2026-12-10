import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

/**
 * The design's monogram circle (34 pt in comments, 52–64 pt in sheets) with
 * the exact letter size each file gives. Decorative: the name sits next to it.
 */
export function MonoAvatar({ mono, size = 34, fontSize = 11, bg = color.sand, fg = color.ink, style }: { mono: string; size?: number; fontSize?: number; bg?: string; fg?: string; style?: StyleProp<ViewStyle> }) {
  return (
    <View accessible={false} importantForAccessibility="no-hide-descendants" style={[{ width: size, height: size, borderRadius: size / 2, backgroundColor: bg, alignItems: 'center', justifyContent: 'center' }, style]}>
      <Text size={fontSize} color={fg}>
        {mono}
      </Text>
    </View>
  );
}
