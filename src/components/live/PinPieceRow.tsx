import React from 'react';
import { View } from 'react-native';
import { Press } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

/** LiveHost's "Pin a piece for viewers" row: swatch, name, live price · stock, and the Pin/Pinned pill. */
export function PinPieceRow({ name, meta, tone, pinned, onPin }: { name: string; meta: string; tone: string; pinned: boolean; onPin: () => void }) {
  return (
    <View style={{ minHeight: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, borderBottomWidth: 1, borderBottomColor: color.line, paddingVertical: 6 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 }}>
        <View accessible={false} style={{ width: 32, height: 40, borderRadius: 6, backgroundColor: tone }} />
        <View style={{ flex: 1 }}>
          <Text size={14}>{name}</Text>
          <Text size={12} color={color.sub}>
            {meta}
          </Text>
        </View>
      </View>
      <Press
        accessibilityLabel={pinned ? `${name} pinned` : `Pin ${name}`}
        accessibilityState={{ selected: pinned }}
        haptic={pinned ? undefined : 'selection'}
        onPress={onPin}
        style={{ height: 32, paddingHorizontal: 14, borderRadius: 16, borderWidth: pinned ? 0 : 1, borderColor: color.ink, backgroundColor: pinned ? color.oxblood : color.paper, justifyContent: 'center' }}
      >
        <Text size={12} color={pinned ? color.paper : color.ink}>
          {pinned ? 'Pinned' : 'Pin'}
        </Text>
      </Press>
    </View>
  );
}

/** A moderation line in the host's chat: message, then Answer and Hide pills. */
export function ChatModRow({ who, text, hidden, answered, onAnswer, onHide }: { who: string; text: string; hidden: boolean; answered: boolean; onAnswer: () => void; onHide: () => void }) {
  const pill = { height: 28, paddingHorizontal: 10, borderRadius: 14, borderWidth: 1, borderColor: color.lineStrong, backgroundColor: color.paper, justifyContent: 'center' } as const;
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#F0EFEC' }}>
      <Text size={13} color={hidden ? color.muted : color.ink} style={{ flex: 1 }}>
        <Text size={13} weight={500} color={hidden ? color.muted : color.ink}>
          {who}
        </Text>{' '}
        {hidden ? 'Hidden and blocked from this live' : text}
      </Text>
      <Press accessibilityLabel={answered ? `Answer to ${who} pinned` : `Answer ${who}`} accessibilityState={{ selected: answered }} onPress={onAnswer} style={pill}>
        <Text size={11}>{answered ? 'Pinned answer' : 'Answer'}</Text>
      </Press>
      <Press accessibilityLabel={hidden ? `${who} hidden` : `Hide ${who}`} accessibilityState={{ selected: hidden }} onPress={onHide} style={pill}>
        <Text size={11} color={color.oxblood}>
          {hidden ? 'Hidden' : 'Hide'}
        </Text>
      </Press>
    </View>
  );
}
