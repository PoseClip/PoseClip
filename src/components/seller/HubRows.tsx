import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Href, useRouter } from 'expo-router';
import Svg, { Path } from 'react-native-svg';
import { Press, Skeleton } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import type { HubOrder, OrderStatus, TopPiece } from './sample';

/** Section head with a 1 pt ink rule below and an optional right link ("Manage"). */
export function HubSectionHead({ title, linkLabel, linkHref, style }: { title: string; linkLabel?: string; linkHref?: Href; style?: StyleProp<ViewStyle> }) {
  const router = useRouter();
  return (
    <View style={[{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', minHeight: linkLabel ? 30 : undefined, paddingBottom: linkLabel ? 0 : 6, borderBottomWidth: 1, borderBottomColor: color.ink }, style]}>
      <Label accessibilityRole="header">{title}</Label>
      {linkLabel && linkHref ? (
        <Press accessibilityRole="link" onPress={() => router.push(linkHref)} style={{ minHeight: 30, justifyContent: 'center' }}>
          <Label color={color.sub}>{linkLabel}</Label>
        </Press>
      ) : null}
    </View>
  );
}

/** Line-drawn shoe/piece icon on a 52 pt field tile. */
export function PieceThumb({ d, size = 52 }: { d: string; size?: number }) {
  return (
    <View style={{ width: size, height: size, backgroundColor: color.field, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={40} height={30} viewBox="0 0 64 48">
        <Path d={d} fill="none" stroke={color.ink} strokeWidth={1.4} />
      </Svg>
    </View>
  );
}

/** Top piece row: thumb, name + looks, sales + units sold. */
export function TopPieceRow({ piece, href = '/Product' }: { piece: TopPiece; href?: Href }) {
  const router = useRouter();
  return (
    <Press
      pressScale={1}
      accessibilityRole="link"
      accessibilityLabel={`${piece.name}, ${piece.looks}, ${piece.sales}, ${piece.units}`}
      onPress={() => router.push(href)}
      style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: color.line }}
    >
      <PieceThumb d={piece.icon} />
      <View style={{ flex: 1 }}>
        <Text size={15} weight={500}>
          {piece.name}
        </Text>
        <Text size={12} color={color.sub}>
          {piece.looks}
        </Text>
      </View>
      <View style={{ alignItems: 'flex-end' }}>
        <Text size={15}>{piece.sales}</Text>
        <Text size={11} color={color.sub}>
          {piece.units}
        </Text>
      </View>
    </Press>
  );
}

const CHIP: Record<OrderStatus, { bg: string; fg: string; border?: string }> = {
  'To ship': { bg: color.ink, fg: color.paper },
  Shipped: { bg: 'transparent', fg: color.ink, border: color.lineStrong },
  Delivered: { bg: color.field, fg: color.ink },
};

/** 26 pt status pill: To ship (ink), Shipped (outline), Delivered (field). */
export function StatusChip({ status }: { status: OrderStatus }) {
  const c = CHIP[status];
  return (
    <View style={{ height: 26, paddingHorizontal: 10, borderRadius: 13, justifyContent: 'center', backgroundColor: c.bg, borderWidth: c.border ? 1 : 0, borderColor: c.border }}>
      <Label letterSpacing={1} color={c.fg}>
        {status}
      </Label>
    </View>
  );
}

/** Recent order row: "#4821 · Square-toe loafer, 38 / From a look by noor.wears" and its status. */
export function RecentOrderRow({ order }: { order: HubOrder }) {
  return (
    <View accessible accessibilityLabel={`${order.id}, ${order.item}, from a look by ${order.via}, ${order.status}`} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12, minHeight: 54, borderBottomWidth: 1, borderBottomColor: color.line }}>
      <View style={{ flex: 1 }}>
        <Text size={14}>
          {order.id} · {order.item}
        </Text>
        <Text size={11} color={color.sub}>
          From a look by {order.via}
        </Text>
      </View>
      <StatusChip status={order.status} />
    </View>
  );
}

/** Skeleton rows while a hub list loads. */
export function HubRowSkeleton({ rows = 3, thumb }: { rows?: number; thumb?: boolean }) {
  return (
    <View>
      {Array.from({ length: rows }, (_, i) => (
        <View key={i} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: color.line }}>
          {thumb ? <Skeleton width={52} height={52} radius={0} /> : null}
          <View style={{ flex: 1, gap: 6 }}>
            <Skeleton width="60%" height={12} />
            <Skeleton width="40%" height={10} />
          </View>
        </View>
      ))}
    </View>
  );
}
