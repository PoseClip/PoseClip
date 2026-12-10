import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface Perk {
  /** A glyph drawn as text, or an element such as an `Icon`. */
  icon: React.ReactNode;
  t: string;
  b: string;
}

/** Row with a round gray glyph badge, a title and a gray explanation (Insider perks, placement benefits). */
export function PerkRow({ icon, t, b, size = 32 }: Perk & { size?: 32 | 36 }) {
  const big = size === 36;
  return (
    <View accessible accessibilityLabel={`${t}. ${b}`} style={{ flexDirection: 'row', gap: 14, paddingVertical: big ? 16 : 14, borderBottomWidth: 1, borderBottomColor: color.line }}>
      <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: color.surface, alignItems: 'center', justifyContent: 'center' }}>
        {typeof icon === 'string' ? <Text size={big ? 15 : 14}>{icon}</Text> : icon}
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <Text size={big ? 16 : 15}>{t}</Text>
        <Text size={13} lineHeight={1.45} color={color.sub}>
          {b}
        </Text>
      </View>
    </View>
  );
}

/** List of PerkRows under an ink hairline, 16 pt side margins. */
export function PerkList({ perks, size, style }: { perks: Perk[]; size?: 32 | 36; style?: StyleProp<ViewStyle> }) {
  return (
    <View accessibilityRole="list" style={[{ marginHorizontal: 16, borderTopWidth: 1, borderTopColor: color.ink }, style]}>
      {perks.map((p) => (
        <PerkRow key={p.t} {...p} size={size} />
      ))}
    </View>
  );
}

/** Numbered perk (IndieLabels): 22 pt light number in a 30 pt column, bold title, gray body. */
export function NumberedPerk({ n, t, d }: { n: string; t: string; d: string }) {
  return (
    <View accessible accessibilityLabel={`${n}. ${t}. ${d}`} style={{ flexDirection: 'row', gap: 10, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: color.line }}>
      <Text size={22} weight={300} lineHeight={1} style={{ width: 30 }}>
        {n}
      </Text>
      <View style={{ flex: 1, gap: 2 }}>
        <Text size={15} weight={500}>
          {t}
        </Text>
        <Text size={13} lineHeight={1.5} color={color.sub}>
          {d}
        </Text>
      </View>
    </View>
  );
}

/** Fine print paragraph: 12 pt gray, 16 pt sides. */
export function FinePrint({ children, size = 12, style }: { children: React.ReactNode; size?: number; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ marginVertical: 14, marginHorizontal: 16 }, style]}>
      <Text size={size} lineHeight={1.5} color={color.sub}>
        {children}
      </Text>
    </View>
  );
}
