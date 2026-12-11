import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Press, Switch } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface SwitchRowProps {
  title: string;
  detail?: string;
  value: boolean;
  onValueChange: (next: boolean) => void;
  /** Locked rows (e.g. "Needed to run POSECLIP") show at .45 opacity and ignore taps. */
  locked?: boolean;
  minHeight?: number;
  last?: boolean;
  style?: StyleProp<ViewStyle>;
}

/**
 * The onboarding/parent screens' switch row: 15 pt title, 12 pt detail, 48 × 28 switch,
 * hairline below, 60 pt tall. The whole row is the switch (role=switch in the design).
 */
export function SwitchRow({ title, detail, value, onValueChange, locked, minHeight = 60, last, style }: SwitchRowProps) {
  const flip = () => {
    if (!locked) onValueChange(!value);
  };
  return (
    <Press
      accessibilityRole="switch"
      accessibilityLabel={detail ? `${title}. ${detail}` : title}
      accessibilityState={{ checked: value, disabled: !!locked }}
      pressScale={1}
      onPress={flip}
      style={[{ minHeight, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, borderBottomWidth: last ? 0 : 1, borderBottomColor: color.line, paddingVertical: 8 }, style]}
    >
      <View style={{ flex: 1, gap: 2 }}>
        <Text size={15}>{title}</Text>
        {detail ? (
          <Text size={12} color={color.sub}>
            {detail}
          </Text>
        ) : null}
      </View>
      {/* Only the design's .45 fades a locked switch: no `disabled` here, or Press would dim it again. */}
      <View style={{ opacity: locked ? 0.45 : 1 }} pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        <Switch value={value} onValueChange={flip} accessibilityLabel={title} />
      </View>
    </Press>
  );
}
