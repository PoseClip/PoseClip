import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { Icon, Press } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface OrderLinkRowProps {
  title: string;
  /** 12 pt gray note after the title, on the same line ("· EU and UK, 14 days"). */
  meta?: string;
  href?: Href;
  onPress?: () => void;
  /** Text chevron ("›") as the design's first row draws it, instead of the icon. */
  textChevron?: boolean;
  last?: boolean;
  style?: StyleProp<ViewStyle>;
}

/** 52 pt navigation row under the order cards: title (with inline note) and a chevron. */
export function OrderLinkRow({ title, meta, href, onPress, textChevron, last, style }: OrderLinkRowProps) {
  const router = useRouter();
  return (
    <Press
      accessibilityRole="link"
      accessibilityLabel={meta ? `${title} ${meta}` : title}
      pressScale={1}
      onPress={() => {
        onPress?.();
        if (href) router.push(href);
      }}
      style={[{ minHeight: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, borderBottomWidth: last ? 0 : 1, borderBottomColor: color.line, paddingVertical: 6 }, style]}
    >
      <Text size={15} style={{ flex: 1 }}>
        {title}
        {meta ? (
          <Text size={12} color={color.sub}>
            {' '}
            {meta}
          </Text>
        ) : null}
      </Text>
      {textChevron ? (
        <Text size={15} color={color.sub}>
          ›
        </Text>
      ) : (
        <View>
          <Icon name="chevronRight" size={16} color={color.sub} />
        </View>
      )}
    </Press>
  );
}
