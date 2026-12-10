import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { FigureProps } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { FitStage, FitTone } from './FitStage';
import { AngleProofBadge } from './AngleProofBadge';

export interface CompareFact {
  k: string;
  v: string;
}

export interface CompareLook {
  name: string;
  /** "@noor.wears · 5’6″ · size S" */
  by: string;
  tone: FitTone;
  facts: readonly CompareFact[];
}

export interface CompareColumnProps {
  look: CompareLook;
  angle: FigureProps['angle'];
  stageHeight?: number;
  style?: StyleProp<ViewStyle>;
}

/** One side of Compare: 300 pt Angle Proof stage, name, who wore it, and fact rows with hairlines. */
export function CompareColumn({ look, angle, stageHeight = 300, style }: CompareColumnProps) {
  return (
    <View accessibilityLabel={`${look.name}, ${look.by}. ${look.facts.map((f) => `${f.k} ${f.v}`).join(', ')}`} style={[{ flex: 1, gap: 8 }, style]}>
      <FitStage tone={look.tone} angle={angle} height={stageHeight}>
        <AngleProofBadge style={{ position: 'absolute', top: 8, left: 8 }} />
      </FitStage>
      <Text size={14} weight={500}>
        {look.name}
      </Text>
      <Text size={12} color={color.sub}>
        {look.by}
      </Text>
      {look.facts.map((f) => (
        <View key={f.k} style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8, borderTopWidth: 1, borderTopColor: color.line, paddingTop: 6 }}>
          <Text size={12} color={color.sub}>
            {f.k}
          </Text>
          <Text size={12}>{f.v}</Text>
        </View>
      ))}
    </View>
  );
}
