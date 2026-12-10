import React from 'react';
import { View } from 'react-native';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

/** A receipt line: date over a 12 pt note, amount at the right, hairline below (52 pt). */
export function InvoiceRow({ date, note, amount }: { date: string; note: string; amount: string }) {
  return (
    <View accessible accessibilityLabel={`${date}, ${note}, ${amount}`} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, minHeight: 52, paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: color.line }}>
      <View style={{ flex: 1 }}>
        <Text size={15}>{date}</Text>
        <Text size={12} color={color.sub}>
          {note}
        </Text>
      </View>
      <Text size={15}>{amount}</Text>
    </View>
  );
}

/** A key/value summary line (52 pt, hairline below): "Due today · $0.00". */
export function KVRow({ k, v, vColor = color.ink, children }: { k: string; v?: string; vColor?: string; children?: React.ReactNode }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, minHeight: 52, paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: color.line }}>
      <Text size={15} style={{ flexShrink: 1 }}>
        {k}
      </Text>
      {v !== undefined ? (
        <Text size={15} color={vColor} align="right" style={{ flexShrink: 1 }}>
          {v}
        </Text>
      ) : null}
      {children}
    </View>
  );
}
