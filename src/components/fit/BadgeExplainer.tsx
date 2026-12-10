import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface FactRow {
  k: string;
  v: string;
  /** 600 for the verdict row. */
  weight?: 400 | 600;
}

/** The 14 pt radius surface card of key/value rows (Fit-verified: "People built like you · 23"). */
export function FactCard({ rows, style }: { rows: readonly FactRow[]; style?: StyleProp<ViewStyle> }) {
  return (
    <View accessibilityLabel={rows.map((r) => `${r.k}, ${r.v}`).join('. ')} style={[{ padding: 14, borderRadius: 14, backgroundColor: color.surface, gap: 8 }, style]}>
      {rows.map((r) => (
        <View key={r.k} style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 10 }}>
          <Text size={14} weight={r.weight ?? 400} style={{ flexShrink: 1 }}>
            {r.k}
          </Text>
          <Text size={14} weight={r.weight ?? 400}>
            {r.v}
          </Text>
        </View>
      ))}
    </View>
  );
}

export interface Reason {
  /** One glyph in the 32 pt circle (↺, %). */
  icon: string;
  title: string;
  body: string;
}

/** Ink rule on top, then one row per reason: glyph circle, 15 pt title, 13 pt body. */
export function ReasonList({ items, style }: { items: readonly Reason[]; style?: StyleProp<ViewStyle> }) {
  return (
    <View accessibilityRole="list" style={[{ borderTopWidth: 1, borderTopColor: color.ink }, style]}>
      {items.map((p) => (
        <View key={p.title} style={{ flexDirection: 'row', gap: 14, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: color.line }}>
          <View accessible={false} style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: color.surface, alignItems: 'center', justifyContent: 'center' }}>
            <Text size={14}>{p.icon}</Text>
          </View>
          <View style={{ flex: 1, gap: 2 }}>
            <Text size={15}>{p.title}</Text>
            <Text size={13} lineHeight={1.45} color={color.sub}>
              {p.body}
            </Text>
          </View>
        </View>
      ))}
    </View>
  );
}

/** Section eyebrow with the design's 20 / 8 pt margins. */
export function ExplainerLabel({ children, style }: { children: string; style?: StyleProp<ViewStyle> }) {
  return (
    <Label color={color.sub} accessibilityRole="header" style={[{ marginTop: 20, marginBottom: 8, marginHorizontal: 16 }, style]}>
      {children}
    </Label>
  );
}
