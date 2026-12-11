import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { Press, Avatar, Skeleton } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { initials } from './palette';

export interface PersonRowProps {
  name: string;
  /** Second line: "@handle · note" or "Designer · Verified · Tailoring". */
  meta: string;
  /** Avatar colour (44 pt circle with white initials). */
  tone: string;
  /** Opens this profile when the name is tapped. */
  href?: Href;
  /** Trailing control(s): FollowButton, Confirm/Delete, or a result line. */
  right?: React.ReactNode;
  minHeight?: number;
  gap?: number;
  last?: boolean;
  style?: StyleProp<ViewStyle>;
}

/** List row: 44 pt initials avatar, 15 pt medium name, 12 pt meta, control at the right, hairline below. */
export function PersonRow({ name, meta, tone, href, right, minHeight = 68, gap = 12, last, style }: PersonRowProps) {
  const router = useRouter();
  const body = (
    <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12, minWidth: 0 }}>
      <Avatar initials={initials(name)} size={44} bg={tone} fg={color.paper} />
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text size={15} weight={500} numberOfLines={1}>
          {name}
        </Text>
        <Text size={12} color={color.sub} numberOfLines={1}>
          {meta}
        </Text>
      </View>
    </View>
  );
  return (
    <View style={[{ flexDirection: 'row', alignItems: 'center', gap, minHeight, borderBottomWidth: last ? 0 : 1, borderBottomColor: color.line }, style]}>
      {href ? (
        <Press accessibilityRole="link" accessibilityLabel={`${name}, ${meta}`} pressScale={1} onPress={() => router.push(href)} style={{ flex: 1, minHeight: 44, justifyContent: 'center' }}>
          {body}
        </Press>
      ) : (
        body
      )}
      {right}
    </View>
  );
}

/** Placeholder rows while people load. */
export function PersonRowSkeleton({ count = 6, minHeight = 68 }: { count?: number; minHeight?: number }) {
  return (
    <View>
      {Array.from({ length: count }).map((_, i) => (
        <View key={i} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight, borderBottomWidth: 1, borderBottomColor: color.line }}>
          <Skeleton width={44} height={44} radius={22} />
          <View style={{ flex: 1, gap: 6 }}>
            <Skeleton width="55%" height={14} />
            <Skeleton width="40%" height={11} />
          </View>
          <Skeleton width={84} height={34} radius={17} />
        </View>
      ))}
    </View>
  );
}
