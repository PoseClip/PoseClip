import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { Press } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface Stat {
  label: string;
  value: string;
}

/** Two-column KPI grid between ink rules, ink dividers between cells (ProInsights). */
export function StatGrid({ stats, style }: { stats: Stat[]; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ marginHorizontal: 16, flexDirection: 'row', flexWrap: 'wrap', borderTopWidth: 1, borderBottomWidth: 1, borderColor: color.ink }, style]}>
      {stats.map((s, i) => (
        <StatTile key={s.label} {...s} divideRight={i % 2 === 0} divideBottom={i < stats.length - 2} />
      ))}
    </View>
  );
}

/** One KPI cell: tracked label, 28 pt light value. */
export function StatTile({ label, value, divideRight, divideBottom }: Stat & { divideRight?: boolean; divideBottom?: boolean }) {
  return (
    <View accessible accessibilityLabel={`${label}: ${value}`} style={{ width: '50%', padding: 12, gap: 2, borderRightWidth: divideRight ? 1 : 0, borderBottomWidth: divideBottom ? 1 : 0, borderColor: color.ink }}>
      <Label color={color.sub}>{label}</Label>
      <Text size={28} weight={300} lineHeight={1.15}>
        {value}
      </Text>
    </View>
  );
}

export interface MetricRowProps {
  title: string;
  detail: string;
  value: string;
  valueDetail: string;
  /** Toned photo placeholder at the left (36 × 44). */
  tone?: string;
  href?: Href;
}

/** 52 pt row: optional toned thumb, title + gray detail at left, value + gray detail at right. */
export function MetricRow({ title, detail, value, valueDetail, tone, href }: MetricRowProps) {
  const router = useRouter();
  const body = (
    <View style={{ minHeight: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, borderBottomWidth: 1, borderBottomColor: color.line, paddingVertical: 4 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flexShrink: 1 }}>
        {tone ? <View style={{ width: 36, height: 44, borderRadius: 6, backgroundColor: tone }} /> : null}
        <View style={{ flexShrink: 1 }}>
          <Text size={15}>{title}</Text>
          <Text size={12} color={color.sub}>
            {detail}
          </Text>
        </View>
      </View>
      <View style={{ alignItems: 'flex-end' }}>
        <Text size={15}>{value}</Text>
        <Text size={12} color={color.sub}>
          {valueDetail}
        </Text>
      </View>
    </View>
  );
  const label = `${title}, ${detail}, ${value}, ${valueDetail}`;
  if (!href) {
    return (
      <View accessible accessibilityLabel={label}>
        {body}
      </View>
    );
  }
  return (
    <Press accessibilityRole="link" accessibilityLabel={label} pressScale={1} onPress={() => router.push(href)}>
      {body}
    </Press>
  );
}

export interface Bar {
  name: string;
  pct: number;
}

/**
 * Horizontal bar chart: 52 pt name, 12 pt rounded track, 40 pt right-aligned %.
 * Bars scale to the largest value, which is drawn in oxblood.
 */
export function BarChart({ bars, style }: { bars: Bar[]; style?: StyleProp<ViewStyle> }) {
  const max = Math.max(1, ...bars.map((b) => b.pct));
  return (
    <View style={[{ gap: 8 }, style]}>
      {bars.map((b) => (
        <View key={b.name} accessible accessibilityLabel={`${b.name}: ${b.pct}%`} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Text size={13} style={{ width: 52 }}>
            {b.name}
          </Text>
          <View style={{ flex: 1, height: 12, borderRadius: 6, backgroundColor: color.surface, overflow: 'hidden' }}>
            <View style={{ height: '100%', width: `${(b.pct / max) * 100}%`, backgroundColor: b.pct === max ? color.oxblood : color.ink }} />
          </View>
          <Text size={13} align="right" style={{ width: 40 }}>
            {b.pct}%
          </Text>
        </View>
      ))}
    </View>
  );
}

export interface Share {
  label: string;
  pct: number;
  fill: string;
}

/** 14 pt stacked share bar with a two-column legend ("Feed looks · 48%"). */
export function ShareBar({ shares, style }: { shares: Share[]; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={style}>
      <View accessible accessibilityLabel={shares.map((s) => `${s.label} ${s.pct}%`).join(', ')} style={{ flexDirection: 'row', height: 14, borderRadius: 7, overflow: 'hidden', marginTop: 10, marginBottom: 8 }}>
        {shares.map((s) => (
          <View key={s.label} style={{ width: `${s.pct}%`, backgroundColor: s.fill }} />
        ))}
      </View>
      <View importantForAccessibility="no-hide-descendants" accessibilityElementsHidden style={{ flexDirection: 'row', flexWrap: 'wrap', rowGap: 4 }}>
        {shares.map((s) => (
          <Text key={s.label} size={13} style={{ width: '50%', paddingRight: 12 }}>
            {s.label} · {s.pct}%
          </Text>
        ))}
      </View>
    </View>
  );
}

/** Mini column chart (the blurred preview in the Pro upsell): equal columns, the tallest in ink. */
export function ColumnChart({ values, height = 44, style }: { values: number[]; height?: number; style?: StyleProp<ViewStyle> }) {
  const max = Math.max(1, ...values);
  return (
    <View style={[{ flexDirection: 'row', alignItems: 'flex-end', gap: 4, height }, style]}>
      {values.map((v, i) => (
        <View key={i} style={{ flex: 1, height: `${(v / max) * 100}%`, backgroundColor: v === max ? color.ink : color.stone }} />
      ))}
    </View>
  );
}
