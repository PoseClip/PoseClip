import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Href, useRouter } from 'expo-router';
import Svg, { Circle, Path } from 'react-native-svg';
import { Press, Icon, Button, ButtonRow } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { bagActions } from '@/state/bag';
import type { FeedPiece } from './types';

export interface PieceCardProps {
  piece: FeedPiece;
  /** 1-based position and total, "2 of 4". */
  index: number;
  total: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  viewHref?: Href;
  bagHref?: Href;
  designerHref?: Href;
  /** Creator whose look drove the add (for the 10 % commission). */
  attributedCreator?: string | null;
  /** Called after the piece is added to the bag (before navigating). */
  onAddToBag?: (piece: FeedPiece) => void;
  /** Distance from the screen bottom. The screen passes tab bar + 6. */
  bottom: number;
  style?: StyleProp<ViewStyle>;
}

/** Size the creator wears, read from "Noor wears S · runs small" → "S". */
const wornSize = (worn: string) => /wears\s+(\S+)/i.exec(worn)?.[1] ?? 'One size';

/**
 * Piece details card over the feed (design/Main.dc.html "Piece details"):
 * icon, category · n of 4, brand with verified mark, item, fit note, price,
 * fabric and look count, designer link, ‹ › and View piece | Add to bag.
 */
export function PieceCard({ piece, index, total, onClose, onPrev, onNext, viewHref = '/Product', bagHref = '/Bag', designerHref = '/Designer', attributedCreator, onAddToBag, bottom, style }: PieceCardProps) {
  const router = useRouter();
  const add = () => {
    bagActions.add({ pieceId: piece.id, brand: piece.brand, name: piece.item, priceCents: piece.priceCents, size: wornSize(piece.worn), attributedCreator: attributedCreator ?? null, sellerId: piece.sellerId });
    onAddToBag?.(piece);
  };
  return (
    <View
      accessibilityLabel="Piece details"
      accessibilityLiveRegion="polite"
      style={[
        {
          position: 'absolute',
          left: 10,
          right: 10,
          bottom,
          zIndex: 6,
          backgroundColor: color.paper,
          borderRadius: 18,
          padding: 14,
          gap: 10,
          shadowColor: '#000',
          shadowOpacity: 0.3,
          shadowRadius: 20,
          shadowOffset: { width: 0, height: 12 },
          elevation: 12,
        },
        style,
      ]}
    >
      <View style={{ flexDirection: 'row', gap: 12 }}>
        <View style={{ width: 72, height: 84, borderRadius: 10, backgroundColor: color.field, alignItems: 'center', justifyContent: 'center' }}>
          <Svg width={58} height={44} viewBox="0 0 64 48" accessible={false} importantForAccessibility="no">
            <Path d={piece.icon} fill="none" stroke={color.ink} strokeWidth={1.3} strokeLinejoin="round" />
          </Svg>
        </View>
        <View style={{ flex: 1, gap: 2, minWidth: 0 }}>
          <Label color={color.sub}>
            {piece.cat} · {index} of {total}
          </Label>
          <Press accessibilityRole="link" accessibilityLabel={piece.brand} pressScale={1} onPress={() => router.push(designerHref)} style={{ flexDirection: 'row', alignItems: 'center', gap: 5, alignSelf: 'flex-start', minHeight: 20 }}>
            <Label letterSpacing={1.6} weight={500}>
              {piece.brand}
            </Label>
            <Svg width={11} height={11} viewBox="0 0 24 24" accessible={false} importantForAccessibility="no">
              <Circle cx={12} cy={12} r={10} fill={color.ink} />
              <Path d="M7 12l3 3 7-7" fill="none" stroke={color.paper} strokeWidth={2.6} />
            </Svg>
          </Press>
          <Text size={18} lineHeight={1.2}>
            {piece.item}
          </Text>
          <Text size={12} color={color.body}>
            {piece.worn}
          </Text>
        </View>
        <View style={{ alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <Press accessibilityLabel="Close piece details" onPress={onClose} style={{ width: 44, height: 44, marginTop: -12, marginRight: -12, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="close" size={16} color={color.ink} strokeWidth={1.6} />
          </Press>
          <Text size={20}>{piece.price}</Text>
        </View>
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingTop: 8, borderTopWidth: 1, borderTopColor: color.line }}>
        <Text size={11} color={color.sub}>
          {piece.fabric}
        </Text>
        <Text size={11} color={color.sub}>
          {piece.looks}
        </Text>
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text size={11} color={color.sub}>
          Designer{' '}
          <Text size={11} color={color.oxblood} accessibilityRole="link" onPress={() => router.push(designerHref)}>
            {piece.designer}
          </Text>
        </Text>
        <View style={{ flexDirection: 'row' }}>
          <Press accessibilityLabel="Previous piece" onPress={onPrev} style={{ width: 36, height: 36, alignItems: 'center', justifyContent: 'center' }}>
            <Text size={16}>‹</Text>
          </Press>
          <Press accessibilityLabel="Next piece" onPress={onNext} style={{ width: 36, height: 36, alignItems: 'center', justifyContent: 'center' }}>
            <Text size={16}>›</Text>
          </Press>
        </View>
      </View>
      <ButtonRow>
        <Button title="View piece" variant="outline" size="m" href={viewHref} />
        <Button title="Add to bag" size="m" onPress={add} href={bagHref} />
      </ButtonRow>
    </View>
  );
}
