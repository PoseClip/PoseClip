import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { Press } from '@/ui';
import { Label } from '@/theme/Text';
import { color } from '@/theme/tokens';

export type FeedType = 'looks' | 'runway' | 'reels' | 'editorial';

const TYPES: { key: FeedType; label: string; href: Href }[] = [
  { key: 'looks', label: 'Looks', href: '/Main' },
  { key: 'runway', label: 'Runway', href: '/Runway' },
  { key: 'reels', label: 'Reels', href: '/Highlights' },
  { key: 'editorial', label: 'Editorial', href: '/Highlights' },
];

export interface FeedTypeNavProps {
  active: FeedType;
  /** White active label and #A8A8A2 inactive labels on the dark runway. */
  onDark?: boolean;
  style?: StyleProp<ViewStyle>;
}

/**
 * The "Looks · Runway · Reels · Editorial" feed-type strip at the top of
 * Runway and Highlights (design: 11 pt tracked, 36 pt rows, 18 pt gaps, hairline
 * under the active one). Uses router.navigate so feeds never stack.
 */
export function FeedTypeNav({ active, onDark, style }: FeedTypeNavProps) {
  const router = useRouter();
  const ink = onDark ? color.paper : color.ink;
  const dim = onDark ? color.darkText : color.sub;
  return (
    <View accessibilityRole="tablist" accessibilityLabel="Feed type" style={[{ flexDirection: 'row', gap: 18 }, style]}>
      {TYPES.map((t) => {
        const on = t.key === active;
        return (
          <Press
            key={t.key}
            accessibilityRole="tab"
            accessibilityLabel={t.label}
            accessibilityState={{ selected: on }}
            pressScale={1}
            onPress={() => {
              if (!on) router.navigate(t.href);
            }}
            style={{ height: 36, justifyContent: 'center', borderBottomWidth: on ? 1 : 0, borderBottomColor: ink }}
          >
            <Label letterSpacing={1.5} weight={on ? 600 : 400} color={on ? ink : dim}>
              {t.label}
            </Label>
          </Press>
        );
      })}
    </View>
  );
}
