import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { Skeleton } from '@/ui';
import type { Kpi } from './sample';

/** One KPI cell: tracked label, 26 pt light value, 11 pt delta. */
export function KpiTile({ kpi, index }: { kpi: Kpi; index: number }) {
  return (
    <View
      accessible
      accessibilityLabel={`${kpi.label}, ${kpi.value}, ${kpi.delta}`}
      style={{ width: '50%', padding: 12, gap: 2, borderColor: color.ink, borderRightWidth: index % 2 === 0 ? 1 : 0, borderBottomWidth: index < 2 ? 1 : 0 }}
    >
      <Label color={color.sub}>{kpi.label}</Label>
      <Text size={26} weight={300}>
        {kpi.value}
      </Text>
      <Text size={11} color={color.body}>
        {kpi.delta}
      </Text>
    </View>
  );
}

/** 2 × 2 KPI grid inside a 1 pt ink frame. Pass `loading` for skeleton cells. */
export function KpiGrid({ kpis, loading, style }: { kpis: Kpi[]; loading?: boolean; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ marginTop: 14, marginHorizontal: 16, borderWidth: 1, borderColor: color.ink, flexDirection: 'row', flexWrap: 'wrap' }, style]}>
      {loading
        ? [0, 1, 2, 3].map((i) => (
            <View key={i} style={{ width: '50%', padding: 12, gap: 6, borderColor: color.ink, borderRightWidth: i % 2 === 0 ? 1 : 0, borderBottomWidth: i < 2 ? 1 : 0 }}>
              <Skeleton width="50%" height={10} />
              <Skeleton width="70%" height={26} />
              <Skeleton width="60%" height={10} />
            </View>
          ))
        : kpis.map((k, i) => <KpiTile key={k.label} kpi={k} index={i} />)}
    </View>
  );
}
