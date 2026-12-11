import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Press } from '@/ui';
import { Label } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface SegmentedProps {
  options: string[];
  value: number;
  onChange: (index: number) => void;
  accessibilityLabel: string;
  style?: StyleProp<ViewStyle>;
}

/** Equal-width radio pill with an ink outline (radius 22): "1 hour · 15 min · At drop". */
export function Segmented({ options, value, onChange, accessibilityLabel, style }: SegmentedProps) {
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={accessibilityLabel} style={[{ flexDirection: 'row', borderWidth: 1, borderColor: color.ink, borderRadius: 22, overflow: 'hidden' }, style]}>
      {options.map((o, i) => {
        const on = i === value;
        return (
          <Press key={o} accessibilityRole="radio" accessibilityLabel={o} accessibilityState={{ selected: on, checked: on }} pressScale={1} onPress={() => onChange(i)} style={{ flex: 1, height: 44, alignItems: 'center', justifyContent: 'center', backgroundColor: on ? color.ink : 'transparent' }}>
            <Label color={on ? color.paper : color.ink}>{o}</Label>
          </Press>
        );
      })}
    </View>
  );
}

export interface UnderlineTabsProps {
  tabs: string[];
  value: number;
  onChange: (index: number) => void;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
}

/** Equal-width 46 pt tab strip with a 1.5 pt ink underline on the current tab (Blocked / Muted). */
export function UnderlineTabs({ tabs, value, onChange, accessibilityLabel, style }: UnderlineTabsProps) {
  return (
    <View accessibilityRole="tablist" accessibilityLabel={accessibilityLabel} style={[{ flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: color.line }, style]}>
      {tabs.map((t, i) => {
        const on = i === value;
        return (
          <Press key={t} accessibilityRole="tab" accessibilityLabel={t} accessibilityState={{ selected: on }} pressScale={1} onPress={() => onChange(i)} style={{ flex: 1, height: 46, alignItems: 'center', justifyContent: 'center', borderBottomWidth: 1.5, borderBottomColor: on ? color.ink : 'transparent' }}>
            <Label letterSpacing={1.8}>{t}</Label>
          </Press>
        );
      })}
    </View>
  );
}
