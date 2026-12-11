import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Press, Icon } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface CheckRowProps {
  checked: boolean;
  onChange: (next: boolean) => void;
  /** The statement next to the box. Pass Text children for inline links. */
  children: React.ReactNode;
  accessibilityLabel: string;
  style?: StyleProp<ViewStyle>;
}

/** 22 pt checkbox (radius 6, ink when ticked) with a 14 pt statement; min 44 pt tall. */
export function CheckRow({ checked, onChange, children, accessibilityLabel, style }: CheckRowProps) {
  return (
    <Press
      accessibilityRole="checkbox"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ checked }}
      pressScale={1}
      onPress={() => onChange(!checked)}
      style={[{ minHeight: 44, flexDirection: 'row', alignItems: 'flex-start', gap: 12, paddingVertical: 10 }, style]}
    >
      <View style={{ width: 22, height: 22, borderRadius: 6, marginTop: 1, backgroundColor: checked ? color.ink : 'transparent', borderWidth: checked ? 0 : 1.5, borderColor: '#8A8A85', alignItems: 'center', justifyContent: 'center' }}>
        {checked ? <Icon name="check" size={14} color={color.paper} strokeWidth={2.4} /> : null}
      </View>
      <Text size={14} lineHeight={1.45} style={{ flex: 1 }}>
        {children}
      </Text>
    </Press>
  );
}
