import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

/** The create screens' 30 pt light title with a 13 pt gray line under it, 20 pt side padding. */
export function TitleBlock({ title, body, style }: { title: string; body?: string; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ paddingHorizontal: 20, paddingBottom: 14 }, style]}>
      <Text size={30} weight={300} lineHeight={1.15} accessibilityRole="header">
        {title}
      </Text>
      {body ? (
        <Text size={13} color={color.sub} lineHeight={1.4} style={{ marginTop: 4 }}>
          {body}
        </Text>
      ) : null}
    </View>
  );
}
