import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { Press } from '@/ui';
import { Text } from '@/theme/Text';
import { color, FontWeight } from '@/theme/tokens';

export interface LedgerRowProps {
  label: string;
  /** Already formatted amount ("−$648.00"). */
  value: string;
  /** Smaller gray sub-line style (12 pt), as for "Includes 10% to creators". */
  sub?: boolean;
  weight?: FontWeight;
  /** Make the label a link (underlined). */
  href?: Href;
  /** Hairline below (default on). */
  line?: boolean;
  /** Padding, matching the design row it sits in. */
  padding?: { top?: number; bottom?: number; horizontal?: number };
  size?: number;
  style?: StyleProp<ViewStyle>;
}

/** One line of a statement: label left, amount right. */
export function LedgerRow({ label, value, sub, weight = 400, href, line = true, padding, size, style }: LedgerRowProps) {
  const router = useRouter();
  const fs = size ?? (sub ? 12 : 14);
  const c = sub ? color.sub : color.ink;
  return (
    <View
      style={[
        {
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 12,
          paddingTop: padding?.top ?? 10,
          paddingBottom: padding?.bottom ?? 10,
          paddingHorizontal: padding?.horizontal ?? 12,
          borderBottomWidth: line ? 1 : 0,
          borderBottomColor: color.line,
        },
        style,
      ]}
    >
      {href ? (
        <Press accessibilityRole="link" onPress={() => router.push(href)} style={{ flexShrink: 1 }}>
          <Text size={fs} color={c} weight={weight} style={{ textDecorationLine: 'underline' }}>
            {label}
          </Text>
        </Press>
      ) : (
        <Text size={fs} color={c} weight={weight} style={{ flexShrink: 1 }}>
          {label}
        </Text>
      )}
      <Text size={fs} color={c} weight={weight} align="right">
        {value}
      </Text>
    </View>
  );
}

/** Key/value row on a toned card ("Sale  $325"), 14 pt, no hairline. */
export function KeyValue({ k, v, weight = 400, size = 14 }: { k: string; v: string; weight?: FontWeight; size?: number }) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 12 }}>
      <Text size={size} weight={weight} style={{ flexShrink: 1 }}>
        {k}
      </Text>
      <Text size={size} weight={weight} align="right" style={{ flexShrink: 1 }}>
        {v}
      </Text>
    </View>
  );
}

/** The design's two-column terms row: 42% gray key, value, 13 pt, hairline below. */
export function TermRow({ k, v }: { k: string; v: string }) {
  return (
    <View style={{ flexDirection: 'row', gap: 10, paddingVertical: 11, borderBottomWidth: 1, borderBottomColor: color.line }}>
      <Text size={13} lineHeight={1.45} color={color.sub} style={{ width: '42%' }}>
        {k}
      </Text>
      <Text size={13} lineHeight={1.45} style={{ flex: 1 }}>
        {v}
      </Text>
    </View>
  );
}
