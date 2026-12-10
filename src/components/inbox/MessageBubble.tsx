import React from 'react';
import { View } from 'react-native';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import type { Message } from './threads';

/**
 * One chat bubble (design/Chat `msgs`): mine are ink on the right with a 4 pt
 * bottom-right corner; theirs are `field` gray on the left. 11 pt meta under it.
 */
export function MessageBubble({ message: m }: { message: Message }) {
  return (
    <View accessible accessibilityLabel={`${m.me ? 'You' : 'Them'}: ${m.text}. ${m.meta}`} style={{ maxWidth: '78%', alignSelf: m.me ? 'flex-end' : 'flex-start', alignItems: m.me ? 'flex-end' : 'flex-start', gap: 3 }}>
      <View
        style={{
          paddingVertical: 10,
          paddingHorizontal: 14,
          backgroundColor: m.me ? color.ink : color.field,
          borderRadius: 18,
          borderBottomRightRadius: m.me ? 4 : 18,
          borderBottomLeftRadius: m.me ? 18 : 4,
        }}
      >
        <Text size={14} lineHeight={1.45} color={m.me ? color.paper : color.ink}>
          {m.text}
        </Text>
      </View>
      <Text size={11} color={color.sub} style={{ paddingHorizontal: 4 }}>
        {m.meta}
      </Text>
    </View>
  );
}

/** The centered "Today" divider. */
export function DayDivider({ children }: { children: string }) {
  return (
    <Text size={11} uppercase letterSpacing={1.4} color={color.sub} style={{ alignSelf: 'center' }}>
      {children}
    </Text>
  );
}
