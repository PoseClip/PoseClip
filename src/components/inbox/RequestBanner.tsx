import React from 'react';
import { View } from 'react-native';
import { Button, ButtonRow } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

/**
 * Shown at the top of a thread that sits in Requests: who it is from and what
 * accepting does, with Accept / Delete. Replying also accepts.
 */
export function RequestBanner({ name, onAccept, onDelete }: { name: string; onAccept: () => void; onDelete: () => void }) {
  return (
    <View accessibilityLiveRegion="polite" style={{ marginHorizontal: 2, padding: 14, borderRadius: 14, backgroundColor: color.surface, gap: 12 }}>
      <Text size={13} lineHeight={1.45} color={color.body}>
        {name} doesn’t follow you, so this message waited in Requests. Accept to move it to Primary and reply; they won’t know you saw it until you do.
      </Text>
      <ButtonRow>
        <Button title="Delete" variant="outline" size="s" onPress={onDelete} />
        <Button title="Accept" size="s" onPress={onAccept} />
      </ButtonRow>
    </View>
  );
}
