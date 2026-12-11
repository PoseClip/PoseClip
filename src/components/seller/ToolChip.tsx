import React from 'react';
import { View } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { Press } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface ToolChipProps {
  label: string;
  href: Href;
  /** ink outline (first), oxblood fill with a live dot (Go live), or the default lineStrong outline. */
  tone?: 'default' | 'strong' | 'live';
  /** Small oxblood "PRO" badge after the label. */
  pro?: boolean;
}

/** 34 pt link pill in the Seller hub's Pro tools strip. */
export function ToolChip({ label, href, tone = 'default', pro }: ToolChipProps) {
  const router = useRouter();
  const live = tone === 'live';
  return (
    <Press
      accessibilityRole="link"
      accessibilityLabel={pro ? `${label}, Pro` : label}
      onPress={() => router.push(href)}
      style={{
        height: 34,
        paddingHorizontal: 12,
        borderRadius: 17,
        borderWidth: live ? 0 : 1,
        borderColor: tone === 'strong' ? color.ink : color.lineStrong,
        backgroundColor: live ? color.oxblood : 'transparent',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
      }}
    >
      {live ? <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: color.paper }} /> : null}
      <Text size={12} color={live ? color.paper : color.ink} numberOfLines={1}>
        {label}
      </Text>
      {pro ? (
        <View style={{ height: 18, paddingHorizontal: 7, borderRadius: 9, backgroundColor: color.oxblood, justifyContent: 'center' }}>
          <Text size={11} letterSpacing={1.2} color={color.paper}>
            PRO
          </Text>
        </View>
      ) : null}
    </Press>
  );
}
