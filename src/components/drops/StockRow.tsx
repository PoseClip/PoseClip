import React from 'react';
import { View } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { Press } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface DropPiece {
  name: string;
  price: string;
  /** Units left. Under 5 reads "Only N left" in oxblood. */
  left: number;
  /** Swatch tone standing in for the photo. */
  bg: string;
}

export const stockLine = (left: number) => (left === 0 ? 'Sold out' : left < 5 ? `Only ${left} left` : `${left} in stock`);

/**
 * A live drop's piece row (design/DropLive): toned swatch, name, stock line and an
 * ink price pill that opens the piece. Sold-out pieces keep the row but grey the pill.
 */
export function StockRow({ piece, href }: { piece: DropPiece; href: Href }) {
  const router = useRouter();
  const low = piece.left < 5;
  const out = piece.left === 0;
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 80, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: color.line }}>
      <View accessible={false} style={{ width: 56, height: 64, backgroundColor: piece.bg }} />
      <View style={{ flex: 1, gap: 2 }}>
        <Text size={15}>{piece.name}</Text>
        <Text size={12} color={low ? color.oxblood : color.sub}>
          {stockLine(piece.left)}
        </Text>
      </View>
      <Press
        accessibilityRole="link"
        accessibilityLabel={`${piece.name}, ${piece.price}${out ? ', sold out' : ''}`}
        onPress={() => router.push(href)}
        style={{ height: 36, paddingHorizontal: 14, borderRadius: 18, backgroundColor: out ? color.lineStrong : color.ink, justifyContent: 'center' }}
      >
        <Text size={12} color={color.paper}>
          {piece.price}
        </Text>
      </Press>
    </View>
  );
}
