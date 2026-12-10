import React from 'react';
import { View } from 'react-native';
import { Press } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { formatUSD, splitCollab } from '@/lib/rules/fees';
import type { CollabBrief } from './liveData';

/**
 * A paid collab brief for a creator: brand, title, what you get (85% via
 * splitCollab, rounded to whole dollars), the ask, the deadline, and Join / Joined.
 */
export function CollabCard({ brief, joined, onToggle }: { brief: CollabBrief; joined: boolean; onToggle: () => void }) {
  // The design shows whole dollars: Math.round(fee × 85%), e.g. $350 → $298.
  const youGet = formatUSD(Math.round(splitCollab(brief.feeCents).creatorCents / 100) * 100);
  return (
    <View style={{ paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: color.line, gap: 6 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 10 }}>
        <View style={{ flex: 1 }}>
          <Label color={color.sub}>{brief.brand}</Label>
          <Text size={17}>{brief.title}</Text>
        </View>
        <View accessible accessibilityLabel={`${youGet} you get`} style={{ alignItems: 'flex-end' }}>
          <Text size={20} weight={300}>
            {youGet}
          </Text>
          <Text size={11} color={color.sub}>
            you get
          </Text>
        </View>
      </View>
      <Text size={13} lineHeight={1.45} color={color.body}>
        {brief.ask}
      </Text>
      <Text size={12} color={color.sub}>
        {brief.meta}
      </Text>
      <Press
        accessibilityState={{ selected: joined }}
        haptic={joined ? undefined : 'light'}
        onPress={onToggle}
        style={{
          alignSelf: 'flex-start',
          height: 38,
          paddingHorizontal: 16,
          borderRadius: 19,
          justifyContent: 'center',
          borderWidth: joined ? 1 : 0,
          borderColor: color.success,
          backgroundColor: joined ? '#EAF4EE' : color.ink,
        }}
      >
        <Text size={12} color={joined ? color.success : color.paper}>
          {joined ? 'Joined · post by the date to get paid' : `Join for ${youGet}`}
        </Text>
      </Press>
    </View>
  );
}

/** A gift offer: tall swatch, piece, brand · your size, Request / Requested pill. */
export function GiftRow({ name, meta, tone, requested, onToggle }: { name: string; meta: string; tone: string; requested: boolean; onToggle: () => void }) {
  return (
    <View style={{ minHeight: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, borderBottomWidth: 1, borderBottomColor: color.line, paddingVertical: 6 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 }}>
        <View accessible={false} style={{ width: 40, height: 52, borderRadius: 8, backgroundColor: tone }} />
        <View style={{ flex: 1 }}>
          <Text size={15}>{name}</Text>
          <Text size={12} color={color.sub}>
            {meta}
          </Text>
        </View>
      </View>
      <Press
        accessibilityLabel={requested ? `${name} requested` : `Request ${name}`}
        accessibilityState={{ selected: requested }}
        onPress={onToggle}
        style={{ height: 38, paddingHorizontal: 14, borderRadius: 19, borderWidth: 1, borderColor: requested ? color.ink : color.lineStrong, backgroundColor: requested ? color.ink : color.paper, justifyContent: 'center' }}
      >
        <Text size={13} color={requested ? color.paper : color.ink}>
          {requested ? 'Requested' : 'Request'}
        </Text>
      </Press>
    </View>
  );
}
