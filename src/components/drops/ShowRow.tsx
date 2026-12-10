import React from 'react';
import { View } from 'react-native';
import { Press } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { Stage, Palette } from '@/components/discover';

export interface RunwayShow {
  time: string;
  house: string;
  what: string;
  look: Palette;
}

/**
 * One show on the Runway Week schedule: a 96 × 128 toned stage with the sample
 * figure, the oxblood time line, house, city/collection and a Remind me pill.
 */
export function ShowRow({ show, reminded, onToggle }: { show: RunwayShow; reminded: boolean; onToggle: () => void }) {
  return (
    <View style={{ flexDirection: 'row', gap: 12, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: color.line }}>
      <Stage look={show.look} width={96} height={128} radius={10} floorPct={0.16} figureTop={0.0625} figureBottom={0} />
      <View style={{ flex: 1, gap: 4 }}>
        <Label color={color.oxblood}>Show · {show.time} ET · live</Label>
        <Text size={16} weight={500}>
          {show.house}
        </Text>
        <Text size={12} color={color.sub}>
          {show.what}
        </Text>
        <Press
          accessibilityLabel={`${reminded ? 'Reminder on' : 'Remind me'}: ${show.house}`}
          accessibilityState={{ selected: reminded }}
          haptic="light"
          onPress={onToggle}
          style={{
            alignSelf: 'flex-start',
            marginTop: 4,
            height: 34,
            paddingHorizontal: 14,
            borderRadius: 17,
            borderWidth: 1,
            borderColor: color.ink,
            backgroundColor: reminded ? color.ink : 'transparent',
            justifyContent: 'center',
          }}
        >
          <Label letterSpacing={1.2} color={reminded ? color.paper : color.ink}>
            {reminded ? 'Reminder on ✓' : 'Remind me'}
          </Label>
        </Press>
      </View>
    </View>
  );
}
