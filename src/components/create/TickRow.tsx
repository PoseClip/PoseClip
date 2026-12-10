import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Press, Icon } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface TickRowProps {
  title: string;
  checked: boolean;
  onChange: (next: boolean) => void;
  style?: StyleProp<ViewStyle>;
}

/**
 * The create flow's checkbox: a 20 pt box on the LEFT of 13 pt copy, as on the
 * memorial and gifted notes (design/Tag.dc.html). Ticked: ink fill, white check.
 */
export function TickRow({ title, checked, onChange, style }: TickRowProps) {
  return (
    <Press accessibilityRole="checkbox" accessibilityLabel={title} accessibilityState={{ checked }} pressScale={1} onPress={() => onChange(!checked)} style={[{ minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 10 }, style]}>
      <View style={{ width: 20, height: 20, borderRadius: 5, borderWidth: checked ? 0 : 1.5, borderColor: color.muted, backgroundColor: checked ? color.ink : 'transparent', alignItems: 'center', justifyContent: 'center' }}>
        {checked ? <Icon name="check" size={14} color={color.paper} strokeWidth={2.4} /> : null}
      </View>
      <Text size={13} lineHeight={1.5} style={{ flex: 1 }}>
        {title}
      </Text>
    </Press>
  );
}

/** The rounded 14 pt note card the ticks sit in: outlined (memorial) or surface-filled (gifted). */
export function NoteCard({ children, outlined, lineColor, style }: { children: React.ReactNode; outlined?: boolean; lineColor?: string; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ marginHorizontal: 16, marginBottom: 12, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 14, borderWidth: outlined ? 1 : 0, borderColor: lineColor ?? color.line, backgroundColor: outlined ? 'transparent' : color.surface }, style]}>
      {children}
    </View>
  );
}
