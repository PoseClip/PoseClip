import React from 'react';
import { View } from 'react-native';
import { Press } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { Glyph, GLYPH } from './Glyph';

export interface CheckRowProps {
  title: string;
  detail?: string;
  checked: boolean;
  onChange: (next: boolean) => void;
  /** Box color when ticked: ink (Unfollow) or oxblood (Block's "Also report"). */
  accent?: string;
  minHeight?: number;
  /** Hide the hairline under the row. */
  last?: boolean;
  size?: number;
}

/**
 * The sheets' checkbox row: label (with optional 12 pt detail) on the left,
 * a 20 pt square box on the right. The whole row toggles; VoiceOver reads it as a checkbox.
 */
export function CheckRow({ title, detail, checked, onChange, accent = color.ink, minHeight = 50, last, size = 15 }: CheckRowProps) {
  return (
    <Press
      accessibilityRole="checkbox"
      accessibilityLabel={detail ? `${title}. ${detail}` : title}
      accessibilityState={{ checked }}
      pressScale={1}
      onPress={() => onChange(!checked)}
      style={{ minHeight, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, borderBottomWidth: last ? 0 : 1, borderBottomColor: color.line, paddingVertical: 6 }}
    >
      <View style={{ flex: 1 }}>
        <Text size={size}>{title}</Text>
        {detail ? (
          <Text size={12} color={color.sub}>
            {detail}
          </Text>
        ) : null}
      </View>
      <View style={{ width: 20, height: 20, borderRadius: 4, borderWidth: checked ? 0 : 1.5, borderColor: color.muted, backgroundColor: checked ? accent : 'transparent', alignItems: 'center', justifyContent: 'center' }}>
        {checked ? <Glyph d={GLYPH.check} size={14} color={color.paper} strokeWidth={2.4} /> : null}
      </View>
    </Press>
  );
}
