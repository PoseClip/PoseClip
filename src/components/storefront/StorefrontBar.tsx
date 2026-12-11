import React from 'react';
import { View } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Press } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface StorefrontBarProps {
  kicker: string;
  title: string;
  cta: string;
  href: Href;
}

/** The floating white 64 pt pill at the foot of every storefront page: kicker, title and a black CTA. */
export function StorefrontBar({ kicker, title, cta, href }: StorefrontBarProps) {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  return (
    <View
      style={{
        position: 'absolute',
        left: 12,
        right: 12,
        bottom: Math.max(insets.bottom, 34),
        minHeight: 64,
        borderRadius: 32,
        backgroundColor: color.paper,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingLeft: 18,
        paddingRight: 8,
        paddingVertical: 8,
        shadowColor: '#000',
        shadowOpacity: 0.25,
        shadowRadius: 15,
        shadowOffset: { width: 0, height: 10 },
        elevation: 8,
      }}
    >
      <View style={{ flex: 1 }}>
        <Label letterSpacing={1.4} color={color.sub} numberOfLines={1}>
          {kicker}
        </Label>
        <Text size={15} numberOfLines={2}>
          {title}
        </Text>
      </View>
      <Press accessibilityRole="link" accessibilityLabel={cta} onPress={() => router.push(href)} style={{ height: 48, paddingHorizontal: 18, borderRadius: 24, backgroundColor: color.ink, alignItems: 'center', justifyContent: 'center' }}>
        <Label letterSpacing={1.4} color={color.paper}>
          {cta}
        </Label>
      </Press>
    </View>
  );
}
