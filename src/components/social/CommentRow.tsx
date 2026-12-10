import React from 'react';
import { View } from 'react-native';
import { Press } from '@/ui';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { Glyph, GLYPH } from './Glyph';
import { MonoAvatar } from './MonoAvatar';

export interface Comment {
  id: string;
  mono: string;
  avBg: string;
  avFg: string;
  who: string;
  badge: string;
  when: string;
  text: string;
  likes: number;
  /** Indented 44 pt as a reply to the comment above. */
  reply: boolean;
  /** "See the 3/4 angle" link text, when the comment points at an angle. */
  angle: string;
}

export interface CommentRowProps {
  comment: Comment;
  liked: boolean;
  onLike: () => void;
  onReply: () => void;
  onMore: () => void;
  onWho: () => void;
  onAngle: () => void;
}

/**
 * One comment from design/Comments: 34 pt monogram, 12 pt name with badge
 * and time, 14 pt text, a 44 pt Reply / ••• row, and the like column at the right.
 */
export function CommentRow({ comment: c, liked, onLike, onReply, onMore, onWho, onAngle }: CommentRowProps) {
  const likes = c.likes + (liked ? 1 : 0);
  return (
    <View style={{ flexDirection: 'row', gap: 10, paddingTop: 14, paddingBottom: 4, marginLeft: c.reply ? 44 : 0 }}>
      <MonoAvatar mono={c.mono} bg={c.avBg} fg={c.avFg} />
      <View style={{ flex: 1, gap: 3 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
          <Press accessibilityRole="link" accessibilityLabel={c.who} onPress={onWho} pressScale={1}>
            <Text size={12} weight={600}>
              {c.who}
            </Text>
          </Press>
          {c.badge ? (
            <View style={{ height: 18, paddingHorizontal: 6, borderRadius: 9, backgroundColor: color.ink, justifyContent: 'center' }}>
              <Label letterSpacing={0.9} color={color.paper}>
                {c.badge}
              </Label>
            </View>
          ) : null}
          <Text size={12} color={color.sub}>
            {c.when}
          </Text>
        </View>
        <Text size={14} lineHeight={1.4}>
          {c.text}
        </Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: -12, marginLeft: -12 }}>
          <Press accessibilityLabel={`Reply to ${c.who}`} onPress={onReply} pressScale={1} style={{ minWidth: 44, height: 44, paddingHorizontal: 12, justifyContent: 'center' }}>
            <Text size={11} color={color.sub}>
              Reply
            </Text>
          </Press>
          <Press accessibilityLabel="More for this comment: report or block" onPress={onMore} pressScale={1} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
            <Text size={11} color={color.sub}>
              •••
            </Text>
          </Press>
          {c.angle ? (
            <Press accessibilityRole="link" onPress={onAngle} pressScale={1} style={{ height: 44, justifyContent: 'center' }}>
              <Text size={11} color={color.oxblood}>
                ↳ {c.angle}
              </Text>
            </Press>
          ) : null}
        </View>
      </View>
      <Press
        accessibilityLabel="Like comment"
        accessibilityState={{ selected: liked }}
        accessibilityValue={{ text: `${likes} likes` }}
        onPress={onLike}
        haptic={liked ? undefined : 'light'}
        style={{ width: 44, height: 44, marginRight: -12, alignItems: 'center', justifyContent: 'center', gap: 1 }}
      >
        <Glyph d={GLYPH.heart} size={16} color={color.ink} strokeWidth={1.5} fill={liked ? color.ink : 'none'} />
        <Text size={11} color={color.sub}>
          {likes}
        </Text>
      </Press>
    </View>
  );
}
