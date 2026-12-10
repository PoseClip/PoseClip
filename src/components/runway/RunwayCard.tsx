import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { Press } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface RunwayCardProps {
  /** "Runway clip · Paris · FW26". */
  eyebrow: string;
  /** The house, 36 pt light; links to its page. */
  designer: string;
  designerHref: Href;
  /** "Look 07 / 32 · walked by ava.lune". */
  meta: string;
  /** Text color; white on the dark runway. */
  ink?: string;
  /** Eyebrow/meta color. Design: #C9C9C3. */
  dim?: string;
  style?: StyleProp<ViewStyle>;
}

/** The title block of a runway clip: eyebrow, designer name (a link) and the look line. */
export function RunwayCard({ eyebrow, designer, designerHref, meta, ink = color.paper, dim = '#C9C9C3', style }: RunwayCardProps) {
  const router = useRouter();
  return (
    <View style={[{ gap: 4 }, style]}>
      <Label letterSpacing={1.8} color={dim}>
        {eyebrow}
      </Label>
      <Press accessibilityRole="link" accessibilityLabel={designer} pressScale={1} onPress={() => router.push(designerHref)} style={{ alignSelf: 'flex-start' }}>
        <Text size={36} weight={300} lineHeight={1} color={ink} accessibilityRole="header">
          {designer}
        </Text>
      </Press>
      <Text size={12} color={dim}>
        {meta}
      </Text>
    </View>
  );
}
