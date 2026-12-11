import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Press } from '@/ui';
import { Label } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface SectionTabsProps<T extends string> {
  tabs: readonly T[];
  value: T;
  onChange: (next: T) => void;
  /**
   * sections: profile sections (40 pt, selected ink/600, others sub, 16 pt side margin).
   * tablist: Followers' tabs (46 pt, letter-spacing 1.8, always ink, full width).
   */
  variant?: 'sections' | 'tablist';
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
}

/** Equal-width text tabs over a hairline, the selected one underlined 1.5 pt in ink. */
export function SectionTabs<T extends string>({ tabs, value, onChange, variant = 'sections', accessibilityLabel, style }: SectionTabsProps<T>) {
  const list = variant === 'tablist';
  return (
    <View
      accessibilityRole={list ? 'tablist' : undefined}
      accessibilityLabel={accessibilityLabel}
      style={[{ flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: color.line }, list ? { marginTop: 10 } : { marginHorizontal: 16, marginTop: 16, marginBottom: 10 }, style]}
    >
      {tabs.map((t) => {
        const on = t === value;
        return (
          <Press
            key={t}
            accessibilityRole={list ? 'tab' : 'button'}
            accessibilityState={{ selected: on }}
            pressScale={1}
            onPress={() => onChange(t)}
            style={{ flex: 1, height: list ? 46 : 40, marginBottom: -1, alignItems: 'center', justifyContent: 'center', borderBottomWidth: 1.5, borderBottomColor: on ? color.ink : 'transparent' }}
          >
            <Label letterSpacing={list ? 1.8 : 1.4} weight={!list && on ? 600 : 400} color={list || on ? color.ink : color.sub}>
              {t}
            </Label>
          </Press>
        );
      })}
    </View>
  );
}
