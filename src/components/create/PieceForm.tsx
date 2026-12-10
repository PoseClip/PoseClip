import React, { useState } from 'react';
import { View } from 'react-native';
import { Field, Button } from '@/ui';
import { Label } from '@/theme/Text';
import type { DraftPiece } from '@/state/draft';

export interface PieceFormProps {
  /** Called with the new piece (and the tagged designer handle, if any) when Brand is filled and the user taps Add piece. */
  onAdd: (piece: Omit<DraftPiece, 'id' | 'earnsCommission' | 'gifted'>, designer?: string) => void;
}

/** "$690" or "690.00" → 69000 cents; empty or junk → undefined. */
export function parsePriceCents(input: string): number | undefined {
  const n = Number(input.replace(/[^0-9.]/g, ''));
  if (!input.trim() || !Number.isFinite(n) || n < 0) return undefined;
  return Math.round(n * 100);
}

/**
 * "Add a piece" (design/Tag.dc.html): Brand, Price and Size side by side, Tag the designer.
 * The design has no submit control; a small outline "Add piece" button saves the row
 * so the form can actually reach the draft.
 */
export function PieceForm({ onAdd }: PieceFormProps) {
  const [brand, setBrand] = useState('');
  const [price, setPrice] = useState('');
  const [size, setSize] = useState('');
  const [designer, setDesigner] = useState('');
  const canAdd = brand.trim().length > 0;

  const submit = () => {
    if (!canAdd) return;
    const handle = designer.trim();
    onAdd({ brand: brand.trim(), name: brand.trim(), category: 'Piece', priceCents: parsePriceCents(price), sizeWorn: size.trim() || undefined }, handle ? `@${handle.replace(/^@+/, '')}` : undefined);
    setBrand('');
    setPrice('');
    setSize('');
    setDesigner('');
  };

  return (
    <View accessibilityLabel="Add a piece" style={{ marginTop: 24, marginHorizontal: 20, gap: 14 }}>
      <Label letterSpacing={1.5}>Add a piece</Label>
      <Field label="Brand" placeholder="House or label" value={brand} onChangeText={setBrand} autoCapitalize="words" returnKeyType="next" />
      <View style={{ flexDirection: 'row', gap: 16 }}>
        <Field label="Price" placeholder="$" value={price} onChangeText={setPrice} keyboardType="decimal-pad" containerStyle={{ flex: 1 }} />
        <Field label="Size" placeholder="—" value={size} onChangeText={setSize} containerStyle={{ flex: 1 }} />
      </View>
      <Field label="Tag the designer" placeholder="@ search designers" value={designer} onChangeText={setDesigner} autoCapitalize="none" autoCorrect={false} returnKeyType="done" onSubmitEditing={submit} />
      <Button title="Add piece" variant="outline" size="s" fullWidth={false} disabled={!canAdd} onPress={submit} />
    </View>
  );
}
