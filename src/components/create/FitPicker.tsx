import React from 'react';
import { View } from 'react-native';
import { Chip } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import type { DraftPiece } from '@/state/draft';

export type FitValue = NonNullable<DraftPiece['fit']>;
export const FITS: FitValue[] = ['Runs small', 'True to size', 'Runs large'];

export interface FitPickerProps {
  piece: Pick<DraftPiece, 'id' | 'name' | 'brand' | 'sizeWorn' | 'fit'>;
  onChange: (fit: FitValue) => void;
  last?: boolean;
}

/**
 * One piece's fit row (design/FitTags.dc.html): name, "brand · wore size", and a
 * three-way radio of Runs small / True to size / Runs large drawn with the kit Chip.
 */
export function FitPicker({ piece, onChange, last }: FitPickerProps) {
  return (
    <View style={{ gap: 8, paddingBottom: 14, borderBottomWidth: last ? 0 : 1, borderBottomColor: color.line }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
        <Text size={15} weight={500} style={{ flexShrink: 1 }}>
          {piece.name}
        </Text>
        <Text size={12} color={color.sub}>
          {piece.brand}
          {piece.sizeWorn ? ` · wore ${piece.sizeWorn}` : ''}
        </Text>
      </View>
      <View accessibilityRole="radiogroup" accessibilityLabel={`Fit of ${piece.name}`} style={{ flexDirection: 'row', gap: 6 }}>
        {FITS.map((f) => (
          <Chip key={f} label={f} selected={piece.fit === f} onPress={() => onChange(f)} style={{ flex: 1, paddingHorizontal: 6 }} />
        ))}
      </View>
    </View>
  );
}
