import React from 'react';
import { View } from 'react-native';
import { Press } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { TOOLS, ToolKey } from './model';
import { HStrip } from './bits';

export interface ToolStripProps {
  active: ToolKey;
  onPick: (tool: ToolKey) => void;
}

/** "Edit tools": Overlays · Text · Trim · Speed · Captions · Adjust · Sound, the current one underlined in ink. */
export function ToolStrip({ active, onPick }: ToolStripProps) {
  return (
    <View
      style={{
        marginTop: 12,
        borderBottomWidth: 1,
        borderBottomColor: color.line,
      }}
    >
      <HStrip accessibilityRole="tablist" accessibilityLabel="Edit tools" contentContainerStyle={{ paddingHorizontal: 14, gap: 2 }}>
        {TOOLS.map((t) => {
          const on = t.key === active;
          return (
            <Press
              key={t.key}
              accessibilityRole="tab"
              accessibilityState={{ selected: on }}
              onPress={() => onPick(t.key)}
              pressScale={1}
              style={{
                minHeight: 44,
                paddingHorizontal: 12,
                justifyContent: 'center',
                borderBottomWidth: 2,
                borderBottomColor: on ? color.ink : 'transparent',
              }}
            >
              <Text size={13} weight={on ? 600 : 400} color={on ? color.ink : color.sub}>
                {t.label}
              </Text>
            </Press>
          );
        })}
      </HStrip>
    </View>
  );
}
