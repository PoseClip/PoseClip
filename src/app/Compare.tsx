import React, { useState } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Screen, ScreenScroll, Header, ScreenTitle, Chip, ChipRow } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { CompareColumn, CompareLook } from '@/components/fit';

/**
 * Compare two Angle Proof looks (design/Compare.dc.html).
 * Back → /Product. An angle tab strip (Front, Side, Back, Walk) turns both
 * figures at once; each column shows the piece, who wore it, price, fit twin
 * match and kept rate, with the same four shots at the same distance and light.
 *
 * Search params (optional):
 *   angle   Front | Side | Back | Walk   (default Front)
 */
const ANGLES = ['Front', 'Side', 'Back', 'Walk'] as const;
type Angle = (typeof ANGLES)[number];

const LOOKS: CompareLook[] = [
  {
    name: 'Soft-shoulder blazer',
    by: '@noor.wears · 5’6″ · size S',
    tone: { bg: '#CBCBC7', j: '#E4DDCD', tc: '#F6F4EE', p: '#E4DDCD', skin: '#5A3B2B' },
    facts: [
      { k: 'Price', v: '$520' },
      { k: 'Fit twin match', v: '94%' },
      { k: 'Kept, not returned', v: '91%' },
    ],
  },
  {
    name: 'Boxy wool blazer',
    by: '@mara.s · 5’5″ · size S',
    tone: { bg: '#D6D1C8', j: '#8C8478', tc: '#2B2B2B', p: '#1A1A1A', skin: '#D9AE90' },
    facts: [
      { k: 'Price', v: '$410' },
      { k: 'Fit twin match', v: '88%' },
      { k: 'Kept, not returned', v: '79%' },
    ],
  },
];

export default function CompareScreen() {
  const params = useLocalSearchParams<{ angle?: string }>();
  const initial = ANGLES.find((a) => a === params.angle) ?? 'Front';
  const [angle, setAngle] = useState<Angle>(initial);

  return (
    <Screen>
      <Header backHref="/Product" />
      <ScreenScroll contentContainerStyle={{ paddingBottom: 30 }}>
        <Rise>
          <ScreenTitle
            title="Compare"
            right={
              <Label color={color.sub}>Angle Proof</Label>
            }
          />
          <ChipRow role="list" accessibilityLabel="Angle" style={{ paddingHorizontal: 16, paddingVertical: 12 }}>
            {ANGLES.map((a) => (
              <Chip key={a} caps role="tab" label={a} selected={angle === a} haptic="selection" onPress={() => setAngle(a)} style={{ borderColor: color.ink }} />
            ))}
          </ChipRow>
          <View style={{ flexDirection: 'row', gap: 8, paddingHorizontal: 16 }}>
            {LOOKS.map((l) => (
              <CompareColumn key={l.name} look={l} angle={angle} />
            ))}
          </View>
          <Text size={12} lineHeight={1.5} color={color.sub} style={{ marginTop: 14, marginHorizontal: 16 }}>
            Same four shots, same distance, same light check. That’s what makes this a fair comparison.
          </Text>
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
