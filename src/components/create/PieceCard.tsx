import React from 'react';
import { View } from 'react-native';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { formatUSD } from '@/lib/rules/fees';
import type { DraftPiece } from '@/state/draft';
import { PieceIcon } from './PieceIcon';

export interface PieceCardProps {
  piece: DraftPiece;
  /** 1-based position in the look, drawn as "01". */
  n: number;
  showPrice: boolean;
  designer?: { handle: string; verified: boolean };
  /** Grid borders: the design draws an ink line right of even cells and under the first row. */
  rightLine?: boolean;
  bottomLine?: boolean;
}

/**
 * One cell of "Pieces in this look" (design/Tag.dc.html): number and category,
 * price (when shown), the garment outline, brand, item · size, and the designer handle in oxblood.
 */
export function PieceCard({ piece, n, showPrice, designer, rightLine, bottomLine }: PieceCardProps) {
  const price = piece.priceCents != null ? formatUSD(piece.priceCents) : 'Price on request';
  return (
    <View
      accessible
      accessibilityLabel={`${piece.category}, ${piece.brand}, ${piece.name}${piece.sizeWorn ? `, size ${piece.sizeWorn}` : ''}${showPrice ? `, ${price}` : ''}${designer ? `, ${designer.handle}` : ''}`}
      style={{ width: '50%', padding: 12, gap: 2, borderColor: color.ink, borderRightWidth: rightLine ? 1 : 0, borderBottomWidth: bottomLine ? 1 : 0 }}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 6 }}>
        <Label letterSpacing={1.2} color={color.sub} style={{ flexShrink: 1 }}>
          {String(n).padStart(2, '0')} · {piece.category}
        </Label>
        {showPrice ? (
          <Text size={13} weight={500}>
            {price}
          </Text>
        ) : null}
      </View>
      <View style={{ alignSelf: 'center', marginVertical: 6 }}>
        <PieceIcon category={piece.category} />
      </View>
      <Text size={15} weight={500}>
        {piece.brand}
      </Text>
      <Text size={12} color={color.body}>
        {piece.name}
        {piece.sizeWorn ? ` · ${piece.sizeWorn}` : ''}
      </Text>
      {designer ? (
        <Text size={11} color={color.oxblood} style={{ marginTop: 2 }}>
          {designer.handle}
          {designer.verified ? <Text size={11} color={color.body}> · ✓</Text> : null}
        </Text>
      ) : null}
    </View>
  );
}
