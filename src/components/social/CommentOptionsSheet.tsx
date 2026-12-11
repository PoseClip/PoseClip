import React from 'react';
import { View } from 'react-native';
import { Sheet, Press } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface CommentOptionsSheetProps {
  who: string | null;
  onClose: () => void;
  onReply: () => void;
  onCopy: () => void;
  onHide: () => void;
  onReport: () => void;
  onBlock: () => void;
  /** "Copied" status line under the rows. */
  toast?: string;
}

/** The ••• sheet on a comment (design/Comments "Comment options"): Reply, Copy text, Hide, Report, Block. */
export function CommentOptionsSheet({ who, onClose, onReply, onCopy, onHide, onReport, onBlock, toast }: CommentOptionsSheetProps) {
  const row = (label: string, onPress: () => void, destructive?: boolean, last?: boolean) => (
    <Press key={label} pressScale={1} onPress={onPress} style={{ minHeight: 50, justifyContent: 'center', borderBottomWidth: last ? 0 : 1, borderBottomColor: '#F0EFEC' }}>
      <Text size={15} color={destructive ? color.oxblood : color.ink}>
        {label}
      </Text>
    </Press>
  );
  return (
    <Sheet visible={!!who} onClose={onClose} title="Comment options">
      <View style={{ paddingTop: 2 }}>
        <Text size={12} color={color.sub}>
          Comment by @{who}
        </Text>
        {row('Reply', onReply)}
        {row('Copy text', onCopy)}
        {row('Hide this comment for me', onHide)}
        {row('Report comment', onReport, true)}
        {row(`Block @${who}`, onBlock, true, true)}
        {toast ? (
          <Text size={13} color={color.success} accessibilityLiveRegion="polite">
            {toast}
          </Text>
        ) : null}
      </View>
    </Sheet>
  );
}
