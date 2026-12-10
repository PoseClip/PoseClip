import React from 'react';
import { View } from 'react-native';
import { Press } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { MonoAvatar } from '@/components/social';

/**
 * A pickable person (design/NewMessage): 60 pt checkbox row with a 40 pt
 * monogram, name, "@handle · note" and a 22 pt circle that fills ink when picked.
 * `locked` rows (the messaging rule says no) are dimmed and not selectable.
 */
export function PersonPickRow({ name, meta, mono, bg, fg, checked, locked, onToggle, last }: { name: string; meta: string; mono: string; bg: string; fg: string; checked: boolean; locked?: boolean; onToggle: () => void; last?: boolean }) {
  return (
    <Press
      accessibilityRole="checkbox"
      accessibilityState={{ checked, disabled: locked }}
      accessibilityLabel={`${name}. ${meta}`}
      disabled={locked}
      pressScale={1}
      onPress={onToggle}
      style={{ minHeight: 60, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, borderBottomWidth: last ? 0 : 1, borderBottomColor: color.line, opacity: locked ? 0.45 : 1 }}
    >
      <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <MonoAvatar mono={mono} size={40} fontSize={13} bg={bg} fg={fg} />
        <View style={{ flex: 1 }}>
          <Text size={15}>{name}</Text>
          <Text size={12} color={color.sub}>
            {meta}
          </Text>
        </View>
      </View>
      <View style={{ width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center', backgroundColor: checked ? color.ink : 'transparent', borderWidth: checked ? 0 : 1.5, borderColor: color.muted }}>
        {checked ? (
          <Text size={12} color={color.paper}>
            ✓
          </Text>
        ) : null}
      </View>
    </Press>
  );
}
