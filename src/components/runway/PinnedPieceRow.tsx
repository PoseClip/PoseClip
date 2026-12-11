import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Press } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface PinnedPieceRowProps {
  tone: string;
  name: string;
  /** Formatted live price and the price it replaces. */
  deal: string;
  was: string;
  stock: number;
  /** "05:22". */
  endsIn: string;
  inBag: boolean;
  onBuy: () => void;
  style?: StyleProp<ViewStyle>;
}

/** The white pinned-piece card above the chat box: live deal countdown, price, stock and the Buy button. */
export function PinnedPieceRow({ tone, name, deal, was, stock, endsIn, inBag, onBuy, style }: PinnedPieceRowProps) {
  return (
    <View accessibilityLabel="Pinned piece" style={[{ padding: 10, borderRadius: 16, backgroundColor: color.paper, flexDirection: 'row', alignItems: 'center', gap: 10 }, style]}>
      <View accessible={false} style={{ width: 58, height: 72, borderRadius: 10, backgroundColor: tone }} />
      <View style={{ flex: 1, gap: 2, minWidth: 0 }}>
        <Label letterSpacing={1.2} color={color.oxblood}>
          Live deal · ends in {endsIn}
        </Label>
        <Text size={15}>{name}</Text>
        <Text size={14}>
          <Text size={14} weight={500}>
            {deal}
          </Text>{' '}
          <Text size={14} color={color.placeholder} style={{ textDecorationLine: 'line-through' }}>
            {was}
          </Text>{' '}
          <Text size={12} color={color.sub}>
            · {stock} left
          </Text>
        </Text>
      </View>
      <Press
        accessibilityLabel={inBag ? `${name} is in your bag` : `Buy ${name} for ${deal}`}
        accessibilityState={{ selected: inBag }}
        haptic={inBag ? undefined : 'light'}
        onPress={onBuy}
        style={{
          height: 44,
          paddingHorizontal: 14,
          borderRadius: 22,
          alignItems: 'center',
          justifyContent: 'center',
          borderWidth: inBag ? 1 : 0,
          borderColor: color.success,
          backgroundColor: inBag ? '#EAF4EE' : color.ink,
        }}
      >
        <Text size={11} letterSpacing={1} color={inBag ? color.success : color.paper}>
          {inBag ? 'In bag ✓' : `Buy ${deal}`}
        </Text>
      </Press>
    </View>
  );
}

/** A piece row inside the "In this live" sheet with its Add/Added pill. */
export function LivePieceRow({ tone, name, tag, price, was, added, onAdd }: { tone: string; name: string; tag?: string; price: string; was?: string; added: boolean; onAdd: () => void }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#F0EFEC' }}>
      <View accessible={false} style={{ width: 44, height: 56, borderRadius: 8, backgroundColor: tone }} />
      <View style={{ flex: 1 }}>
        <Text size={14}>
          {name}
          {tag ? (
            <Text size={11} letterSpacing={0.9} color={color.oxblood}>
              {' '}
              {tag}
            </Text>
          ) : null}
        </Text>
        <Text size={13}>
          {price}
          {was ? (
            <Text size={13} color={color.placeholder} style={{ textDecorationLine: 'line-through' }}>
              {' '}
              {was}
            </Text>
          ) : null}
        </Text>
      </View>
      <Press
        accessibilityLabel={added ? `${name} added` : `Add ${name}`}
        accessibilityState={{ selected: added }}
        onPress={onAdd}
        style={{ height: 34, paddingHorizontal: 14, borderRadius: 17, borderWidth: 1, borderColor: added ? color.success : color.ink, backgroundColor: added ? '#EAF4EE' : color.paper, alignItems: 'center', justifyContent: 'center' }}
      >
        <Text size={12} color={added ? color.success : color.ink}>
          {added ? 'Added' : 'Add'}
        </Text>
      </Press>
    </View>
  );
}
