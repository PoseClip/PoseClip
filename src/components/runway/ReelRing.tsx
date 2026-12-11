import React from 'react';
import { View } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { Press, Figure } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface ReelRingData {
  name: string;
  /** Figure colors: jacket, collar, skin; tile tone behind the head. */
  jacket: string;
  collar: string;
  skin: string;
  bg: string;
  href: Href;
  /** Accessibility label, e.g. "Reel by ava.lune", "Sponsored clip by Halden". */
  aria: string;
}

/**
 * One model reel in the Highlights strip: a 62 pt ring (1.5 pt ink outline,
 * 3 pt white gap) holding the figure's head and shoulders, the name below.
 */
export function ReelRing({ reel }: { reel: ReelRingData }) {
  const router = useRouter();
  const inner = 62 - 2 * 3;
  return (
    <Press accessibilityRole="link" accessibilityLabel={reel.aria} onPress={() => router.push(reel.href)} style={{ width: 66, alignItems: 'center', gap: 6 }}>
      <View style={{ width: 62, height: 62, borderRadius: 31, borderWidth: 1.5, borderColor: color.ink, padding: 1.5, backgroundColor: color.paper }}>
        <View style={{ flex: 1, borderRadius: 31, backgroundColor: reel.bg, overflow: 'hidden', alignItems: 'center' }}>
          <View style={{ transform: [{ translateY: inner * 0.04 }] }}>
            <Figure angle="Detail" height={inner} jacket={reel.jacket} shirt={reel.collar} trouser={reel.jacket} skin={reel.skin} />
          </View>
        </View>
      </View>
      <Text size={11} numberOfLines={1} style={{ maxWidth: 66 }}>
        {reel.name}
      </Text>
    </Press>
  );
}
