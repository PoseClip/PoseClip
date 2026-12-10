import React from 'react';
import { View } from 'react-native';
import { Press } from '@/ui';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { formatUSD } from '@/lib/rules/fees';
import type { BagItem } from '@/state/bag';
import { Swatch } from './Swatch';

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
 * One piece in the bag: 96 × 128 toned block with the stage strip, brand eyebrow,
 * name, variant, creator credit, quantity stepper and line total.
 */
export function BagLine({ item, onQty }: { item: BagItem; onQty: (qty: number) => void }) {
  return (
    <View style={{ flexDirection: 'row', gap: 14, padding: 16, borderBottomWidth: 1, borderBottomColor: color.line }}>
      <Swatch width={96} height={128} stage />
      <View style={{ flex: 1, gap: 3 }}>
        <Label color={color.sub}>{item.brand}</Label>
        <Text size={16} weight={500}>
          {item.name}
        </Text>
        <Text size={12} color={color.body}>
          {item.size}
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
