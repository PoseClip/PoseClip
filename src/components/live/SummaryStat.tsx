import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

/** LiveHost's running stat cell (Sales / Orders / Deal ends): label over a 22 pt light number. */
export function HostStat({ label, value, accent, last }: { label: string; value: string; accent?: boolean; last?: boolean }) {
  return (
    <View accessible accessibilityLabel={`${label} ${value}`} style={{ flex: 1, paddingVertical: 12, paddingHorizontal: 14, borderRightWidth: last ? 0 : 1, borderRightColor: color.line }}>
      <Label color={color.sub}>{label}</Label>
      <Text size={22} weight={300} color={accent ? color.oxblood : color.ink} accessibilityLiveRegion="polite">
        {value}
      </Text>
    </View>
  );
}

export interface SummaryStatItem {
  label: string;
  value: string;
  sub: string;
}

/** One LiveSummary KPI: label, 26 pt light value, 12 pt note. */
export function SummaryStat({ label, value, sub, style }: SummaryStatItem & { style?: StyleProp<ViewStyle> }) {
  return (
    <View accessible accessibilityLabel={[label, value, sub].filter(Boolean).join(', ')} style={[{ gap: 2, padding: 12 }, style]}>
      <Label color={color.sub}>{label}</Label>
      <Text size={26} weight={300}>
        {value}
      </Text>
      {sub ? (
        <Text size={12} color={color.sub}>
          {sub}
        </Text>
      ) : null}
    </View>
  );
}

/** Two-column KPI grid between ink rules, inner hairlines as in the design. */
export function SummaryGrid({ items, style }: { items: SummaryStatItem[]; style?: StyleProp<ViewStyle> }) {
  const rows: SummaryStatItem[][] = [];
  for (let i = 0; i < items.length; i += 2) rows.push(items.slice(i, i + 2));
  return (
    <View style={[{ borderTopWidth: 1, borderBottomWidth: 1, borderColor: color.ink }, style]}>
      {rows.map((row, r) => (
        <View key={r} style={{ flexDirection: 'row', borderBottomWidth: r < rows.length - 1 ? 1 : 0, borderBottomColor: color.line }}>
          {row.map((k, c) => (
            <SummaryStat key={k.label} {...k} style={{ flex: 1, borderRightWidth: c === 0 ? 1 : 0, borderRightColor: color.ink }} />
          ))}
        </View>
      ))}
    </View>
  );
}

/** A line in a money box: label left, amount right. `small` = 12 pt gray, `total` = 15 pt with a rule above. */
export function MoneyLine({ label, amount, small, total, weight }: { label: string; amount: string; small?: boolean; total?: boolean; weight?: 400 | 600 }) {
  const size = small ? 12 : total ? 15 : 13;
  const c = small ? color.sub : color.ink;
  return (
    <View
      accessible
      accessibilityLabel={`${label} ${amount}`}
      style={[{ flexDirection: 'row', justifyContent: 'space-between', gap: 12 }, total ? { paddingTop: 6, marginTop: 6, borderTopWidth: 1, borderTopColor: color.lineStrong } : null]}
    >
      <Text size={size} lineHeight={1.6} weight={weight} color={c} style={{ flexShrink: 1 }}>
        {label}
      </Text>
      <Text size={size} lineHeight={1.6} weight={weight} color={c}>
        {amount}
      </Text>
    </View>
  );
}

/** The soft gray rounded box that holds MoneyLines and a note. */
export function MoneyBox({ children, style }: { children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[{ paddingVertical: 14, paddingHorizontal: 16, borderRadius: 14, backgroundColor: color.surface }, style]}>{children}</View>;
}
