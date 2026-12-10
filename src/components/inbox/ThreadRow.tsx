import React from 'react';
import { View } from 'react-native';
import { Press } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { MonoAvatar } from '@/components/social';
import { VerifiedBadge } from './VerifiedBadge';
import type { Thread } from './threads';

/**
 * One inbox row (design/Inbox): 48 pt monogram with the verified dot, name
 * (600 when unread) and one-line snippet, time and the oxblood unread dot.
 */
export function ThreadRow({ thread, onPress, last }: { thread: Thread; onPress: () => void; last?: boolean }) {
  const { person: p, snip, when, unread } = thread;
  return (
    <Press
      pressScale={1}
      accessibilityLabel={`${p.name}. ${snip}. ${when}${unread ? '. Unread' : ''}`}
      onPress={onPress}
      style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, paddingHorizontal: 16, borderBottomWidth: last ? 0 : 1, borderBottomColor: '#F0F0ED' }}
    >
      <View style={{ width: 48, height: 48 }}>
        <MonoAvatar mono={p.mono} size={48} fontSize={13} bg={p.bg} fg={p.fg} />
        {p.verified ? <VerifiedBadge /> : null}
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <Text size={15} weight={unread ? 600 : 400} numberOfLines={1}>
          {p.name}
        </Text>
        <Text size={13} color={unread ? color.ink : color.sub} numberOfLines={1}>
          {snip}
        </Text>
      </View>
      <View style={{ alignItems: 'flex-end', gap: 6, minHeight: 30 }}>
        <Text size={11} color={color.sub}>
          {when}
        </Text>
        {unread ? <View style={{ width: 9, height: 9, borderRadius: 4.5, backgroundColor: color.oxblood }} /> : null}
      </View>
    </Press>
  );
}
