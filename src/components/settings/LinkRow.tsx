import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { Press } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface LinkRowProps {
  title: string;
  href?: Href;
  onPress?: () => void;
  /** Use replace instead of push. */
  replace?: boolean;
  /** Oxblood text (Delete account). */
  destructive?: boolean;
  align?: 'center' | 'left';
  size?: number;
  style?: StyleProp<ViewStyle>;
}

/** An inline text link from the design turned into a 44 pt-tall tappable row with underlined 13 pt text. */
export function LinkRow({ title, href, onPress, replace, destructive, align = 'center', size = 13, style }: LinkRowProps) {
  const router = useRouter();
  return (
    <Press
      accessibilityRole="link"
      pressScale={1}
      onPress={() => {
        onPress?.();
        if (href) (replace ? router.replace : router.push)(href);
      }}
      style={[{ minHeight: 44, flexDirection: 'row', alignItems: 'center', justifyContent: align === 'center' ? 'center' : 'flex-start' }, style]}
    >
      <Text size={size} color={destructive ? color.oxblood : color.ink} style={{ textDecorationLine: 'underline' }}>
        {title}
      </Text>
    </Press>
  );
}
