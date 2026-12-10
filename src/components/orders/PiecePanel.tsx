import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { Swatch } from './Swatch';

export interface PiecePanelProps {
  title: string;
  /** Gray 13 pt line ("Lune Atelier · Size 38 · $260"). */
  meta?: string;
  /** Third 12 pt line with its own color (status). */
  status?: string;
  statusColor?: string;
  /** Right-aligned 15 pt value (the total). */
  value?: string;
  tone?: string;
  /** Border: hairline (ParentApproval) or ink (CancelOrder). */
  border?: 'line' | 'ink';
  titleSize?: number;
  style?: StyleProp<ViewStyle>;
}

/** The rounded order card with a 52 × 64 (or 56 × 70) toned block, lines of copy and a value. */
export function PiecePanel({ title, meta, status, statusColor = color.sub, value, tone = color.stone, border = 'line', titleSize = 15, style }: PiecePanelProps) {
  const big = border === 'line';
  return (
    <View
      accessible
      accessibilityLabel={[title, meta, status, value].filter(Boolean).join(', ')}
      style={[{ padding: 14, paddingHorizontal: big ? 14 : 16, borderWidth: 1, borderColor: border === 'ink' ? color.ink : color.line, borderRadius: 16, flexDirection: 'row', gap: 12, alignItems: 'center' }, style]}
    >
      <Swatch width={big ? 56 : 52} height={big ? 70 : 64} radius={8} tone={tone} />
      <View style={{ flex: 1, gap: 2 }}>
        <Text size={titleSize}>{title}</Text>
        {meta ? (
          <Text size={big ? 12 : 13} color={color.sub}>
            {meta}
          </Text>
        ) : null}
        {status ? (
          <Text size={12} color={statusColor}>
            {status}
          </Text>
        ) : null}
      </View>
      {value ? <Text size={15}>{value}</Text> : null}
    </View>
  );
}
