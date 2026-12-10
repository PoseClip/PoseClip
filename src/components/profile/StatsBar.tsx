import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { Press } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface Stat {
  value: string;
  label: string;
  href?: Href;
}

/** Three equal columns between hairlines: 20 pt light number over an 11 pt tracked label. */
export function StatsBar({ stats, style }: { stats: Stat[]; style?: StyleProp<ViewStyle> }) {
  const router = useRouter();
  return (
    <View style={[{ flexDirection: 'row', borderTopWidth: 1, borderBottomWidth: 1, borderColor: color.line }, style]}>
      {stats.map((s, i) => {
        const inner = (
          <View style={{ paddingVertical: 10, alignItems: 'center', gap: 0 }}>
            <Text size={20} weight={300}>
              {s.value}
            </Text>
            <Label color={color.sub}>{s.label}</Label>
          </View>
        );
        const cell: ViewStyle = { flex: 1, borderLeftWidth: i > 0 ? 1 : 0, borderColor: color.line };
        return s.href ? (
          <Press key={s.label} pressScale={1} accessibilityLabel={`${s.value} ${s.label}`} onPress={() => router.push(s.href!)} style={cell}>
            {inner}
          </Press>
        ) : (
          <View key={s.label} accessible accessibilityLabel={`${s.value} ${s.label}`} style={cell}>
            {inner}
          </View>
        );
      })}
    </View>
  );
}
