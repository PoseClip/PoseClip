import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface ChatMessage {
  id: string;
  who: string;
  text: string;
  /** The host's replies sit in an oxblood bubble. */
  host?: boolean;
}

export interface LiveChatProps {
  messages: ChatMessage[];
  /** How many of the newest messages to show. Design: 5. */
  visible?: number;
  style?: StyleProp<ViewStyle>;
}

/** The live chat column over the stream: translucent bubbles, newest at the bottom, announced politely. */
export function LiveChat({ messages, visible = 5, style }: LiveChatProps) {
  const shown = messages.slice(-visible);
  return (
    <View accessibilityRole="list" accessibilityLabel="Live chat" accessibilityLiveRegion="polite" style={[{ gap: 6, alignItems: 'flex-start' }, style]}>
      {shown.map((m) => (
        <View key={m.id} style={{ maxWidth: '100%', paddingVertical: 5, paddingHorizontal: 9, borderRadius: 10, backgroundColor: m.host ? 'rgba(142,42,34,.92)' : 'rgba(0,0,0,.38)' }}>
          <Text size={13} lineHeight={1.35} color={color.paper}>
            <Text size={13} lineHeight={1.35} weight={500} color={color.paper}>
              {m.who}
            </Text>{' '}
            {m.text}
          </Text>
        </View>
      ))}
    </View>
  );
}
