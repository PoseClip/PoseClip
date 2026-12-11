import React from 'react';
import { Press } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

/** The 40 pt round − / + outline button (Resell's price). Hit area grows to 44 pt. */
export function RoundStep({ kind, onPress, accessibilityLabel, disabled }: { kind: 'minus' | 'plus'; onPress: () => void; accessibilityLabel: string; disabled?: boolean }) {
  return (
    <Press accessibilityLabel={accessibilityLabel} disabled={disabled} pressScale={0.9} onPress={onPress} style={{ width: 40, height: 40, borderRadius: 20, borderWidth: 1, borderColor: color.ink, alignItems: 'center', justifyContent: 'center' }}>
      <Text size={18} lineHeight={1}>
        {kind === 'minus' ? '−' : '+'}
      </Text>
    </Press>
  );
}
