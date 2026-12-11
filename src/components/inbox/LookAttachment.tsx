import React from 'react';
import { View } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { Press } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { Stage, Palette } from '@/components/discover';

const CREAM: Palette = { j: '#E4DDCD', p: '#E4DDCD', skin: '#5A3B2B', bg: '#CBCBC7', floor: '#2B2A28' };

/**
 * A look shared in a thread (design/Chat): 210 pt card, 150 pt stage with the
 * figure, "Shared look" eyebrow and "Title · handle". Opens the look's screen.
 */
export function LookAttachment({ title, by, href, mine = true, look = CREAM }: { title: string; by: string; href: Href; mine?: boolean; look?: Palette }) {
  const router = useRouter();
  return (
    <Press
      accessibilityRole="link"
      accessibilityLabel={`Shared look: ${title} by ${by}`}
      pressScale={0.98}
      onPress={() => router.push(href)}
      style={{ alignSelf: mine ? 'flex-end' : 'flex-start', width: 210, borderWidth: 1, borderColor: color.lineStrong, borderRadius: 16, borderBottomRightRadius: mine ? 4 : 16, borderBottomLeftRadius: mine ? 16 : 4, overflow: 'hidden' }}
    >
      <Stage look={look} height={150} />
      <View style={{ paddingVertical: 8, paddingHorizontal: 10 }}>
        <Label letterSpacing={1.2} color={color.sub}>
          Shared look
        </Label>
        <Text size={13}>
          {title} · {by}
        </Text>
      </View>
    </Press>
  );
}
