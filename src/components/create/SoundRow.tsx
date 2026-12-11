import React from 'react';
import { View } from 'react-native';
import { Press } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import type { LibraryTrack } from './draftExtras';

/**
 * A licensed-library track (design/AddSound.dc.html): 44 pt art square with ♪
 * (✓ on oxblood when picked), title, "genre · mood", and the length. Radio: tapping
 * the picked row clears it.
 */
export function SoundRow({ track, selected, onPress }: { track: LibraryTrack; selected: boolean; onPress: () => void }) {
  return (
    <Press accessibilityRole="radio" accessibilityLabel={`${track.title}, ${track.meta}, ${track.length}`} accessibilityState={{ selected, checked: selected }} pressScale={1} onPress={onPress} style={{ minHeight: 68, flexDirection: 'row', alignItems: 'center', gap: 12, borderBottomWidth: 1, borderBottomColor: color.line }}>
      <View accessible={false} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center', backgroundColor: selected ? color.oxblood : color.surface }}>
        <Text size={16} color={selected ? color.paper : color.ink}>
          {selected ? '✓' : '♪'}
        </Text>
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <Text size={16}>{track.title}</Text>
        <Text size={12} letterSpacing={0.4} color={color.sub}>
          {track.meta}
        </Text>
      </View>
      <Text size={12} color={color.sub}>
        {track.length}
      </Text>
    </Press>
  );
}
