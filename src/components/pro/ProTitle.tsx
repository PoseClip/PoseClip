import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Display, Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

/** Eyebrow, 32 pt light title and an optional 14 pt intro, as at the top of every Pro screen. */
export function ProTitle({ eyebrow, title, body, style }: { eyebrow: string; title: string; body?: string; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ paddingTop: 4, paddingHorizontal: 16, paddingBottom: 14 }, style]}>
      <Label color={color.sub}>{eyebrow}</Label>
      <Display size={32} accessibilityRole="header" style={{ marginTop: 4 }}>
        {title}
      </Display>
      {body ? (
        <Text size={14} lineHeight={1.45} color={color.body} style={{ marginTop: 8 }}>
          {body}
        </Text>
      ) : null}
    </View>
  );
}
