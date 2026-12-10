import React from 'react';
import { View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Href, useRouter } from 'expo-router';
import { Press } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { formatUSD } from '@/lib/rules/fees';

/**
 * A piece a seller put on hold in the thread (design/Chat): 250 pt ink-outlined
 * card, 56 pt product sketch, name, "Size 38 · held until Fri" and a 34 pt
 * "Add to bag · $325" pill that opens the bag.
 */
export function PieceAttachment({ name, detail, priceCents, href }: { name: string; detail: string; priceCents: number; href: Href }) {
  const router = useRouter();
  const price = formatUSD(priceCents);
  return (
    <View accessible accessibilityLabel={`${name}. ${detail}`} style={{ alignSelf: 'flex-start', width: 250, borderWidth: 1, borderColor: color.ink, borderRadius: 16, borderBottomLeftRadius: 4, padding: 12, flexDirection: 'row', gap: 12, alignItems: 'center' }}>
      <View accessible={false} style={{ width: 56, height: 56, backgroundColor: color.field, alignItems: 'center', justifyContent: 'center' }}>
        <Svg width={44} height={33} viewBox="0 0 64 48">
          <Path d="M6 34 Q6 22 20 22 H34 Q42 22 48 28 L58 32 V38 H6 Z M20 26 H34" fill="none" stroke={color.ink} strokeWidth={1.3} />
        </Svg>
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <Text size={14} weight={500}>
          {name}
        </Text>
        <Text size={12} color={color.body}>
          {detail}
        </Text>
        <Press accessibilityRole="link" accessibilityLabel={`Add to bag, ${price}`} onPress={() => router.push(href)} style={{ marginTop: 4, height: 34, borderRadius: 17, backgroundColor: color.ink, alignItems: 'center', justifyContent: 'center' }}>
          <Label letterSpacing={1.2} color={color.paper}>
            Add to bag · {price}
          </Label>
        </Press>
      </View>
    </View>
  );
}
