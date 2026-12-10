import React from 'react';
import { Press } from '@/ui';
import { Label } from '@/theme/Text';
import { color } from '@/theme/tokens';

/** The 48 pt centered "Cancel" / "Keep following" link under a sheet's main button: 11 pt, tracked 2, uppercase. */
export function SheetTextLink({ title, onPress, height = 48 }: { title: string; onPress: () => void; height?: number }) {
  return (
    <Press accessibilityRole="button" onPress={onPress} style={{ height, alignItems: 'center', justifyContent: 'center' }}>
      <Label letterSpacing={2} color={color.ink}>
        {title}
      </Label>
    </Press>
  );
}
