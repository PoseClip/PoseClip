import React from 'react';
import { View } from 'react-native';
import { Press } from '@/ui';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { formatUSD } from '@/lib/rules/fees';
import type { BagItem } from '@/state/bag';
import Svg, { Path } from 'react-native-svg';
import { Swatch } from './Swatch';
import { PIECE_OUTLINES, bagVariant } from './types';

/** The bordered − n + control from the bag (40 pt buttons in a 22 pt-radius outline). */
export function QtyStepper({ qty, onChange, label = 'Quantity' }: { qty: number; onChange: (next: number) => void; label?: string }) {
  return (
    <View accessibilityRole="adjustable" accessibilityLabel={label} accessibilityValue={{ text: String(qty) }} style={{ flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: color.lineStrong, borderRadius: 22 }}>
      <Press accessibilityLabel="Decrease" pressScale={0.9} onPress={() => onChange(Math.max(0, qty - 1))} style={{ width: 40, height: 40, alignItems: 'center', justifyContent: 'center' }}>
        <Text size={16}>−</Text>
      </Press>
      <Text size={14} align="center" style={{ minWidth: 18 }}>
        {qty}
      </Text>
      <Press accessibilityLabel="Increase" pressScale={0.9} onPress={() => onChange(qty + 1)} style={{ width: 40, height: 40, alignItems: 'center', justifyContent: 'center' }}>
        <Text size={16}>+</Text>
      </Press>
    </View>
  );
}

/**
 * One piece in the bag: 96 × 128 toned block with the stage strip and garment outline, brand eyebrow,
 * name, variant ("Cream · S"), creator credit, quantity stepper and line total.
 */
export function BagLine({ item, onQty }: { item: BagItem; onQty: (qty: number) => void }) {
  return (
    <View style={{ flexDirection: 'row', gap: 14, padding: 16, borderBottomWidth: 1, borderBottomColor: color.line }}>
      <Swatch width={96} height={128} stage>
        {PIECE_OUTLINES[item.pieceId] ? (
          <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' }}>
            <Svg width={76} height={58} viewBox="0 0 64 48" aria-hidden>
              <Path d={PIECE_OUTLINES[item.pieceId]} fill="#F4F4F2" stroke={color.ink} strokeWidth={1.2} strokeLinejoin="round" />
            </Svg>
          </View>
        ) : null}
      </Swatch>
      <View style={{ flex: 1, gap: 3 }}>
        <Label color={color.sub}>{item.brand}</Label>
        <Text size={16} weight={500}>
          {item.name}
        </Text>
        <Text size={12} color={color.body}>
          {bagVariant(item)}
        </Text>
        {item.attributedCreator ? (
          <Text size={11} color={color.oxblood}>
            From Look 01 · credit to @{item.attributedCreator}
          </Text>
        ) : null}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: 6 }}>
          <QtyStepper qty={item.qty} onChange={onQty} label={`Quantity, ${item.name}`} />
          <Text size={16}>{formatUSD(item.priceCents * item.qty)}</Text>
        </View>
      </View>
    </View>
  );
}
