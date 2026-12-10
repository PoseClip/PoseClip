import React from 'react';
import { View } from 'react-native';
import { Button } from '@/ui';
import { Text, Display } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { Glyph, GLYPH } from './Glyph';

export interface DonePanelProps {
  title: string;
  body: string;
  /** Left, outlined action. */
  secondary: { title: string; onPress: () => void; height?: number };
  /** Right, filled action. */
  primary: { title: string; onPress: () => void; height?: number };
}

/**
 * The confirmation state shared by the Block and Report sheets: a 56 pt ink
 * circle with a check, 26 pt light title, one paragraph and two buttons side by side.
 */
export function DonePanel({ title, body, secondary, primary }: DonePanelProps) {
  return (
    <View accessibilityLiveRegion="polite" style={{ paddingTop: 16, paddingBottom: 2, gap: 12, alignItems: 'center' }}>
      <View accessible={false} style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: color.ink, alignItems: 'center', justifyContent: 'center' }}>
        <Glyph d={GLYPH.check} size={24} color={color.paper} strokeWidth={2} />
      </View>
      <Display size={26} align="center" accessibilityRole="header">
        {title}
      </Display>
      <Text size={14} lineHeight={1.5} color={color.body} align="center">
        {body}
      </Text>
      <View style={{ flexDirection: 'row', gap: 8, marginTop: 6, alignSelf: 'stretch' }}>
        <View style={{ flex: 1 }}>
          <Button title={secondary.title} variant="outline" onPress={secondary.onPress} style={{ height: secondary.height ?? 50, borderRadius: (secondary.height ?? 50) / 2 }} />
        </View>
        <View style={{ flex: 1 }}>
          <Button title={primary.title} onPress={primary.onPress} style={{ height: primary.height ?? 50, borderRadius: (primary.height ?? 50) / 2 }} />
        </View>
      </View>
    </View>
  );
}
