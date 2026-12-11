import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { Press, Icon, Avatar } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import type { FeedCreator } from './types';

export interface CaptionBlockProps {
  creator: FeedCreator;
  following: boolean;
  /** Draw the unfollowed pill outlined (white border, clear fill) instead of filled, as on the feed tour still. */
  followOutline?: boolean;
  onToggleFollow: () => void;
  /** Caption copy; any @handle listed in `mentions` becomes an underlined link. */
  caption: string;
  mentions?: { handle: string; href: Href }[];
  /** Piece chips: "Blazer $520", "Trouser $340", "+2". */
  chips?: { label: string; href: Href }[];
  /** Always true when a piece has a paid tag. */
  earnsCommission?: boolean;
  /** Trailing arrow to the next feed page ("Next: photos"). */
  next?: { href: Href; accessibilityLabel: string };
  style?: StyleProp<ViewStyle>;
}

/** Splits the caption around its @mentions so they can be links. */
function captionParts(caption: string, mentions: { handle: string; href: Href }[]): { text: string; href?: Href }[] {
  if (!mentions.length) return [{ text: caption }];
  const re = new RegExp(`(${mentions.map((m) => m.handle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g');
  return caption
    .split(re)
    .filter((s) => s.length)
    .map((text) => ({ text, href: mentions.find((m) => m.handle === text)?.href }));
}

/**
 * The white-on-photo creator block from the Pose page: avatar + handle (to the
 * profile), Follow/Following pill, caption with designer links, piece chips,
 * the "Earns commission" label and the arrow to the next page.
 */
export function CaptionBlock({ creator, following, followOutline, onToggleFollow, caption, mentions = [], chips = [], earnsCommission, next, style }: CaptionBlockProps) {
  const router = useRouter();
  return (
    <View style={[{ gap: 9 }, style]}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <Press accessibilityRole="link" accessibilityLabel={creator.handle} pressScale={1} onPress={() => router.push(creator.href)} style={{ flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 44 }}>
          <Avatar initials={creator.initials} size={32} bg={color.paper} fg={color.ink} />
          <Text size={14} weight={500} color={color.paper}>
            {creator.handle}
          </Text>
        </Press>
        <Press
          accessibilityLabel={`${following ? 'Unfollow' : 'Follow'} ${creator.handle}`}
          accessibilityState={{ selected: following }}
          onPress={onToggleFollow}
          style={{
            height: 30,
            paddingHorizontal: 12,
            borderRadius: 15,
            borderWidth: 1,
            borderColor: following ? 'rgba(255,255,255,.6)' : color.paper,
            backgroundColor: following ? 'rgba(255,255,255,.16)' : followOutline ? 'transparent' : color.paper,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Label letterSpacing={1.2} color={following || followOutline ? color.paper : color.ink}>
            {following ? 'Following' : 'Follow'}
          </Label>
        </Press>
      </View>
      <Text size={13} lineHeight={1.45} color="#ECECE8">
        {captionParts(caption, mentions).map((p, i) =>
          p.href ? (
            <Text key={i} size={13} lineHeight={1.45} color={color.paper} accessibilityRole="link" onPress={() => router.push(p.href as Href)} style={{ textDecorationLine: 'underline' }}>
              {p.text}
            </Text>
          ) : (
            <Text key={i} size={13} lineHeight={1.45} color="#ECECE8">
              {p.text}
            </Text>
          ),
        )}
      </Text>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        {chips.map((c) => (
          <Press
            key={c.label}
            accessibilityRole="link"
            accessibilityLabel={c.label}
            onPress={() => router.push(c.href)}
            style={{ height: 30, paddingHorizontal: 10, borderRadius: 15, backgroundColor: 'rgba(255,255,255,.14)', borderWidth: 1, borderColor: 'rgba(255,255,255,.4)', alignItems: 'center', justifyContent: 'center' }}
          >
            <Text size={11} color={color.paper} numberOfLines={1}>
              {c.label}
            </Text>
          </Press>
        ))}
        {earnsCommission ? <EarnsCommission /> : null}
        {next ? (
          <Press accessibilityRole="link" accessibilityLabel={next.accessibilityLabel} onPress={() => router.push(next.href)} style={{ marginLeft: 'auto', width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="arrowDown" size={20} color={color.paper} strokeWidth={1.6} />
          </Press>
        ) : null}
      </View>
    </View>
  );
}

/** The white "Earns commission" pill shown beside pieces with paid tags. */
export function EarnsCommission({ style }: { style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ height: 24, paddingHorizontal: 9, borderRadius: 12, backgroundColor: color.paper, alignItems: 'center', justifyContent: 'center' }, style]}>
      <Text size={11} weight={500} letterSpacing={0.3} color={color.ink} numberOfLines={1}>
        Earns commission
      </Text>
    </View>
  );
}
