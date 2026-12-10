import React from 'react';
import { View } from 'react-native';
import { Press } from '@/ui';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { formatHeightIn } from './draftExtras';

export const HEIGHT_MIN_IN = 56;
export const HEIGHT_MAX_IN = 80;

/** "Your height" with − / + 40 pt ring buttons (design/FitTags.dc.html). Value in inches. */
export function HeightStepper({ inches, onChange }: { inches: number; onChange: (next: number) => void }) {
  const step = (d: number) => onChange(Math.min(HEIGHT_MAX_IN, Math.max(HEIGHT_MIN_IN, inches + d)));
  return (
    <View accessibilityRole="adjustable" accessibilityLabel="Your height" accessibilityValue={{ text: formatHeightIn(inches) }} style={{ minHeight: 56, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: color.line }}>
      <View>
        <Label color={color.sub}>Your height</Label>
        <Text size={24} weight={300} accessibilityLiveRegion="polite">
          {formatHeightIn(inches)}
        </Text>
      </View>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Press accessibilityLabel="Shorter" onPress={() => step(-1)} disabled={inches <= HEIGHT_MIN_IN} style={ring}>
          <Text size={18} lineHeight={1}>
            −
          </Text>
        </Press>
        <Press accessibilityLabel="Taller" onPress={() => step(1)} disabled={inches >= HEIGHT_MAX_IN} style={ring}>
          <Text size={18} lineHeight={1}>
            +
          </Text>
        </Press>
      </View>
    </View>
  );
}

const ring = { width: 40, height: 40, borderRadius: 20, borderWidth: 1, borderColor: color.ink, alignItems: 'center' as const, justifyContent: 'center' as const };
