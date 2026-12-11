import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Press } from '@/ui';
import { Text, Sub } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface RadioRowProps {
  label: string;
  /** Secondary line under the label. */
  detail?: string;
  selected: boolean;
  onPress: () => void;
  /** Dimmed and not selectable (the design's aria-disabled option). */
  locked?: boolean;
  /** 'ring' = 22 pt ring with a 10 pt dot (Messages); 'solid' = 20 pt dot filled by a 6 pt border (Appeal). */
  dot?: 'ring' | 'solid';
  minHeight?: number;
  size?: number;
  last?: boolean;
  style?: StyleProp<ViewStyle>;
}

/** One option in a settings radiogroup: full-width row, hairline below, dot at the right. */
export function RadioRow({ label, detail, selected, onPress, locked, dot = 'ring', minHeight = 64, size = 15, last, style }: RadioRowProps) {
  return (
    <Press
      accessibilityRole="radio"
      accessibilityLabel={label}
      accessibilityState={{ selected, checked: selected, disabled: !!locked }}
      pressScale={1}
      onPress={() => {
        if (!locked) onPress();
      }}
      style={[{ minHeight, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, borderBottomWidth: last ? 0 : 1, borderBottomColor: color.line, paddingVertical: 8, opacity: locked ? 0.45 : 1 }, style]}
    >
      <View style={{ flex: 1, gap: 2 }}>
        <Text size={size}>{label}</Text>
        {detail ? <Sub size={12}>{detail}</Sub> : null}
      </View>
      {dot === 'ring' ? (
        <View style={{ width: 22, height: 22, borderRadius: 11, borderWidth: 1.5, borderColor: selected ? color.ink : color.stone, alignItems: 'center', justifyContent: 'center' }}>
          <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: selected ? color.ink : 'transparent' }} />
        </View>
      ) : (
        <View style={{ width: 20, height: 20, borderRadius: 10, borderWidth: selected ? 6 : 1.5, borderColor: selected ? color.ink : color.muted }} />
      )}
    </Press>
  );
}
