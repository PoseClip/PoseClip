import React from 'react';
import { View } from 'react-native';
import { useRouter, Href } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Press } from './Press';
import { Icon, IconName } from './Icon';
import { Label } from '@/theme/Text';
import { color, tabBar } from '@/theme/tokens';

export type TabKey = 'feed' | 'runway' | 'editorial' | 'me';

const TABS: { key: TabKey; label: string; icon: IconName; href: Href }[] = [
  { key: 'feed', label: 'Feed', icon: 'feed', href: '/Main' },
  { key: 'runway', label: 'Runway', icon: 'runway', href: '/Runway' },
  { key: 'editorial', label: 'Editorial', icon: 'editorial', href: '/Highlights' },
  { key: 'me', label: 'Me', icon: 'me', href: '/Profile' },
];

export interface TabBarProps {
  /** Which tab is current. Omit when none is (e.g. Search, Inbox). */
  active?: TabKey;
}

/**
 * The dark tab bar: Feed, Runway, + shoot, Editorial, Me. 84 pt tall on a
 * 34 pt-inset phone (50 pt of items plus the home-indicator inset).
 * Tabs use router.navigate so switching never stacks duplicate screens.
 */
export function TabBar({ active }: TabBarProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const bottom = Math.max(insets.bottom, 8);
  const items = [TABS[0], TABS[1], 'shoot', TABS[2], TABS[3]] as const;
  return (
    <View
      accessibilityRole="tablist"
      accessibilityLabel="Main"
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height: tabBar.height - 34 + bottom,
        backgroundColor: tabBar.background,
        borderTopWidth: 1,
        borderTopColor: color.darkLine,
        flexDirection: 'row',
        paddingHorizontal: 8,
      }}
    >
      {items.map((t) =>
        t === 'shoot' ? (
          <View key="shoot" style={{ flex: 1, alignItems: 'center' }}>
            <Press
              accessibilityLabel="Shoot a new look"
              pressScale={0.9}
              haptic="light"
              onPress={() => router.push('/Capture')}
              style={{
                width: 48,
                height: 48,
                marginTop: -8,
                borderRadius: 24,
                backgroundColor: color.paper,
                borderWidth: 4,
                borderColor: color.darkSurface,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon name="plus" size={22} color={color.darkSurface} strokeWidth={1.8} />
            </Press>
          </View>
        ) : (
          <Press
            key={t.key}
            accessibilityRole="tab"
            accessibilityLabel={t.label}
            accessibilityState={{ selected: active === t.key }}
            pressScale={0.9}
            onPress={() => router.navigate(t.href)}
            style={{ flex: 1, height: tabBar.itemHeight, alignItems: 'center', justifyContent: 'center', gap: 4 }}
          >
            <Icon name={t.icon} size={22} color={active === t.key ? color.paper : color.darkText} strokeWidth={active === t.key ? 1.8 : 1.5} />
            <Label letterSpacing={1} weight={active === t.key ? 600 : 500} color={active === t.key ? color.paper : color.darkText}>
              {t.label}
            </Label>
          </Press>
        ),
      )}
    </View>
  );
}

/** Height to pad scroll content so the last row clears the tab bar. */
export function useTabBarHeight() {
  const insets = useSafeAreaInsets();
  return tabBar.height - 34 + Math.max(insets.bottom, 8);
}
