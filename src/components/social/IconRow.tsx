import React from 'react';
import { View } from 'react-native';
import { Press } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { Glyph } from './Glyph';

export interface IconRowProps {
  label: string;
  /** Design path for the leading 20 pt glyph. */
  icon: string;
  /** 12 pt gray note at the right ("5 pieces", "Only you see it"). */
  note?: string;
  /** Oxblood for destructive rows. */
  destructive?: boolean;
  onPress?: () => void;
  /** Replaces the note (e.g. a Switch). */
  right?: React.ReactNode;
  last?: boolean;
  accessibilityLabel?: string;
}

/** The option sheets' row: glyph, 15 pt label, optional note, 52 pt tall, hairline below. */
export function IconRow({ label, icon, note, destructive, onPress, right, last, accessibilityLabel }: IconRowProps) {
  const c = destructive ? color.oxblood : color.ink;
  const inner = (
    <View style={{ minHeight: 52, flexDirection: 'row', alignItems: 'center', gap: 14, borderBottomWidth: last ? 0 : 1, borderBottomColor: color.line, paddingVertical: 6 }}>
      <Glyph d={icon} size={20} color={c} />
      <Text size={15} color={c} style={{ flex: 1 }}>
        {label}
      </Text>
      {right ??
        (note ? (
          <Text size={12} color={color.sub}>
            {note}
          </Text>
        ) : null)}
    </View>
  );
  if (!onPress) return inner;
  return (
    <Press pressScale={1} accessibilityLabel={accessibilityLabel ?? (note ? `${label}. ${note}` : label)} onPress={onPress}>
      {inner}
    </Press>
  );
}
