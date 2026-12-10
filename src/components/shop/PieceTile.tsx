import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { Figure, Icon, Press } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { PriceLine } from './PriceLine';
import { EarnsCommissionBadge } from './EarnsCommissionBadge';
import type { LookFigure, Piece } from './types';

export interface PieceTileProps {
  piece: Pick<Piece, 'brand' | 'name' | 'priceCents' | 'tone' | 'earnsCommission'>;
  /** Route to open (default: the product page). */
  href?: Href;
  onPress?: () => void;
  width?: number;
  /** Photo height; the text block sits below it. */
  photoHeight?: number;
  style?: StyleProp<ViewStyle>;
}

/** Vertical piece card for grids (Designer, Bag suggestions): toned photo, brand, name, price, commission label. */
export function PieceTile({ piece, href = '/Product', onPress, width = 160, photoHeight = 200, style }: PieceTileProps) {
  const router = useRouter();
  return (
    <Press
      accessibilityRole="link"
      accessibilityLabel={`${piece.brand}, ${piece.name}`}
      pressScale={0.98}
      onPress={() => {
        onPress?.();
        if (href) router.push(href);
      }}
      style={[{ width, gap: 6 }, style]}
    >
      <View style={{ width, height: photoHeight, backgroundColor: piece.tone }} />
      <View style={{ gap: 2 }}>
        <Label letterSpacing={1.2} color={color.sub}>
          {piece.brand}
        </Label>
        <Text size={14} numberOfLines={2}>
          {piece.name}
        </Text>
        <PriceLine priceCents={piece.priceCents} size={14} />
        {piece.earnsCommission ? <EarnsCommissionBadge style={{ marginTop: 2 }} /> : null}
      </View>
    </Press>
  );
}

export interface PieceRowProps {
  piece: Pick<Piece, 'brand' | 'name' | 'priceCents' | 'tone' | 'earnsCommission'>;
  /** Size shown on the size button. */
  size: string;
  /** Whether the piece is included (checkbox on the left). */
  included: boolean;
  onToggle: () => void;
  /** Tap on "Size M ▾". */
  onSize?: () => void;
  last?: boolean;
}

/** List row from Complete the look: include checkbox, swatch, brand, name, size button, price. */
export function PieceRow({ piece, size, included, onToggle, onSize, last }: PieceRowProps) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 84, borderBottomWidth: last ? 0 : 1, borderBottomColor: color.line }}>
      <Press
        accessibilityRole="checkbox"
        accessibilityLabel={`Include ${piece.name}`}
        accessibilityState={{ checked: included }}
        haptic="selection"
        onPress={onToggle}
        style={{ width: 28, height: 28, marginRight: 16, borderWidth: 1, borderColor: color.ink, backgroundColor: included ? color.ink : 'transparent', alignItems: 'center', justifyContent: 'center' }}
      >
        {included ? <Icon name="check" size={14} color={color.paper} strokeWidth={2.4} /> : null}
      </Press>
      <View accessible={false} style={{ width: 52, height: 64, backgroundColor: piece.tone }} />
      <View style={{ flex: 1, minWidth: 0, gap: 3, paddingVertical: 10 }}>
        <Label letterSpacing={1.2} color={color.sub}>
          {piece.brand}
        </Label>
        <Text size={15}>{piece.name}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <Press accessibilityLabel={`Size ${size}, change`} onPress={onSize} disabled={!onSize} style={{ alignSelf: 'flex-start', minHeight: 28, paddingHorizontal: 10, borderWidth: 1, borderColor: color.ink, borderRadius: 14, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 4 }}>
            <Text size={12}>Size {size}</Text>
            {onSize ? <Icon name="chevronDown" size={10} color={color.ink} strokeWidth={2} /> : null}
          </Press>
          {piece.earnsCommission ? <EarnsCommissionBadge /> : null}
        </View>
      </View>
      <PriceLine priceCents={piece.priceCents} size={15} />
    </View>
  );
}

export interface LookTileProps {
  by: string;
  figure: LookFigure;
  href?: Href;
  width?: number;
  height?: number;
}

/** A 96 × 136 look thumbnail ("Worn in these looks"): figure on a toned stage with @creator. */
export function LookTile({ by, figure: f, href = '/Main', width = 96, height = 136 }: LookTileProps) {
  const router = useRouter();
  return (
    <Press accessibilityRole="link" accessibilityLabel={`Look by ${by}`} pressScale={0.98} onPress={() => router.push(href)} style={{ width, height, backgroundColor: f.bg, overflow: 'hidden' }}>
      <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '17%', backgroundColor: f.floor }} />
      <View style={{ position: 'absolute', top: '9%', bottom: '5%', left: 0, right: 0, alignItems: 'center', justifyContent: 'flex-end' }}>
        <Figure height={height * 0.86} jacket={f.jacket} shirt={f.shirt} trouser={f.trouser} skin={f.skin} />
      </View>
      <Text size={11} color={color.paper} style={{ position: 'absolute', left: 6, bottom: 4 }}>
        @{by}
      </Text>
    </Press>
  );
}
