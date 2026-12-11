import React from 'react';
import { View } from 'react-native';
import { Press } from '@/ui';
import { Label } from '@/theme/Text';
import { color } from '@/theme/tokens';

/**
 * The inbox's three equal-width folder tabs (design/Inbox `nav[aria-label=Folders]`):
 * 42 pt tall, 11 pt tracked uppercase, 1.5 pt ink underline on the selected one.
 */
export function FolderTabs<T extends string>({ tabs, value, onChange, counts }: { tabs: T[]; value: T; onChange: (t: T) => void; counts?: Partial<Record<T, number>> }) {
  return (
    <View accessibilityRole="tablist" accessibilityLabel="Folders" style={{ flexDirection: 'row', marginTop: 12, marginHorizontal: 16, borderBottomWidth: 1, borderBottomColor: color.line }}>
      {tabs.map((t) => {
        const on = t === value;
        const n = counts?.[t];
        return (
          <Press
            key={t}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            pressScale={1}
            onPress={() => onChange(t)}
            style={{ flex: 1, height: 42, alignItems: 'center', justifyContent: 'center', marginBottom: -1, borderBottomWidth: 1.5, borderBottomColor: on ? color.ink : 'transparent' }}
          >
            <Label letterSpacing={1.2} weight={on ? 600 : 400} color={on ? color.ink : color.sub}>
              {n ? `${t} (${n})` : t}
            </Label>
          </Press>
        );
      })}
    </View>
  );
}
