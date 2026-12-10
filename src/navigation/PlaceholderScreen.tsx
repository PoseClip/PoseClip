import React from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen, ScreenScroll, Header, ScreenTitle, Row, TabBar } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { SCREEN_BY_NAME } from './screens';

/**
 * Stand-in for a screen that hasn't been built yet. Shows the design's title
 * and every screen the design links to, so the app has no dead ends while
 * screens are being built. Replaced screen by screen (see docs/ROUTES.md).
 */
export function PlaceholderScreen({ name }: { name: string }) {
  const router = useRouter();
  const meta = SCREEN_BY_NAME[name];
  const hasTabBar = ['Main', 'Look', 'Angles', 'Runway', 'Highlights', 'Profile', 'Search', 'Inbox', 'Notifications', 'PersonProfile'].includes(name);
  return (
    <Screen>
      <Header />
      <ScreenTitle title={meta?.title ?? name} subtitle={`design/${name}.dc.html · not built yet`} />
      <ScreenScroll tabBar={hasTabBar}>
        <View style={{ paddingHorizontal: 16, paddingTop: 18 }}>
          <Text size={11} weight={500} uppercase letterSpacing={1.4} color={color.sub} style={{ marginBottom: 4 }}>
            Goes to
          </Text>
          {(meta?.goesTo ?? []).map((t) => (
            <Row key={t} title={SCREEN_BY_NAME[t]?.title ?? t} value={`/${t}`} onPress={() => router.push(`/${t}`)} />
          ))}
          {!meta?.goesTo.length ? <Text color={color.sub}>This screen links nowhere. Use Back.</Text> : null}
        </View>
      </ScreenScroll>
      {hasTabBar ? <TabBar /> : null}
    </Screen>
  );
}
