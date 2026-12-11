import React from 'react';
import { View } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { Press, Skeleton } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { BellToggle } from './BellToggle';

export type DropKind = 'Live' | 'Release' | 'Collab' | 'Pre-order' | 'Launch';

export interface Drop {
  day: string;
  dow: string;
  kind: DropKind;
  time: string;
  title: string;
  brand: string;
  wait: string;
  href: Href;
}

/**
 * One row of the drops calendar: date column, the drop (taps through to it)
 * and the 44 pt alert bell. Collabs get an oxblood kind label.
 */
export function DropRow({ drop, alertOn, onToggleAlert }: { drop: Drop; alertOn: boolean; onToggleAlert: () => void }) {
  const router = useRouter();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 96, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: color.line }}>
      <View style={{ width: 52, alignItems: 'center' }} accessible accessibilityLabel={`${drop.dow} ${drop.day}`}>
        <Text size={30} weight={300} lineHeight={1}>
          {drop.day}
        </Text>
        <Label color={color.sub}>{drop.dow}</Label>
      </View>
      <Press pressScale={0.98} accessibilityRole="link" onPress={() => router.push(drop.href)} style={{ flex: 1, minWidth: 0, gap: 3 }}>
        <Label color={drop.kind === 'Collab' ? color.oxblood : color.sub}>
          {drop.kind} · {drop.time}
        </Label>
        <Text size={16} weight={500}>
          {drop.title}
        </Text>
        <Text size={12} color={color.sub}>
          {drop.brand} · {drop.wait} waiting
        </Text>
      </Press>
      <BellToggle on={alertOn} onToggle={onToggleAlert} accessibilityLabel={(alertOn ? 'Alert on for ' : 'Notify me about ') + drop.title} />
    </View>
  );
}

/** Loading placeholder shaped like a DropRow. */
export function DropRowSkeleton() {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 96, borderBottomWidth: 1, borderBottomColor: color.line }}>
      <View style={{ width: 52, alignItems: 'center', gap: 6 }}>
        <Skeleton width={30} height={28} />
        <Skeleton width={28} height={11} />
      </View>
      <View style={{ flex: 1, gap: 6 }}>
        <Skeleton width="40%" height={11} />
        <Skeleton width="85%" height={16} />
        <Skeleton width="55%" height={12} />
      </View>
      <Skeleton width={44} height={44} radius={22} />
    </View>
  );
}
