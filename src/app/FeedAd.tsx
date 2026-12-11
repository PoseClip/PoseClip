import React from 'react';
import { NativeScrollEvent, NativeSyntheticEvent, ScrollView, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Screen, Press } from '@/ui';
import { Rise } from '@/motion';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { FigureFill, useFeedLayout } from '@/components/feed';
import { SponsorLabel, GradientFill } from '@/components/runway';

/**
 * In-feed shoppable clip · free accounts only (design/FeedAd.dc.html).
 * One sponsored card between creator clips: the "Sponsored · Halden" label and
 * "Why am I seeing this?" (Privacy choices) at the top, two progress segments,
 * the clip, and at the bottom the headline, two shoppable loafers and the
 * disclosure line. Swiping up leaves the ad for the creators it sits between.
 * No search params.
 */
const AD = {
  sponsor: 'Sponsored · Halden',
  headline: 'The loafer that walks all day',
  shop: [
    { n: 'Square-toe loafer', p: '$325 · in your size 8' },
    { n: 'Penny loafer', p: '$290 · in your size 8' },
  ],
  disclosure: 'One ad between creator clips, free accounts only · never chosen from your fit profile or past activity · swipe up for creators',
};

export default function FeedAdScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { fromTop, height } = useFeedLayout();

  // "Swipe up for creators": a pull past the end returns to the feed the ad sits in.
  const onEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (e.nativeEvent.contentOffset.y > 40) {
      if (router.canGoBack()) router.back();
      else router.navigate('/Highlights');
    }
  };

  return (
    <Screen dark background={color.ink}>
      <ScrollView bounces alwaysBounceVertical showsVerticalScrollIndicator={false} onScrollEndDrag={onEnd} contentContainerStyle={{ height }}>
        <View accessibilityLabel="Sponsored shoppable clip from Halden" style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }}>
          <GradientFill angle={170} stops={[{ offset: 0, color: '#3B2C24' }, { offset: 0.7, color: '#1A1A1A' }]} />
          <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: fromTop(150), height: 470, alignItems: 'center' }}>
            <FigureFill angle="Walk" jacket="#BDB6A8" shirt="#BDB6A8" trouser="#2A2A2A" shoe="#8A5A3C" skin="#D9AE90" />
          </View>
        </View>

        <View accessible={false} style={{ position: 'absolute', left: 16, right: 16, top: fromTop(62), flexDirection: 'row', gap: 4 }}>
          <View style={{ flex: 1, height: 3, borderRadius: 2, backgroundColor: 'rgba(255,255,255,.9)' }} />
          <View style={{ flex: 1, height: 3, borderRadius: 2, backgroundColor: 'rgba(255,255,255,.35)' }} />
        </View>

        <View style={{ position: 'absolute', left: 16, right: 16, top: fromTop(78), flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <SponsorLabel variant="sponsored" label={AD.sponsor} />
          <Press accessibilityRole="link" accessibilityLabel="Why am I seeing this?" pressScale={1} onPress={() => router.push('/PrivacyChoices')} style={{ minHeight: 44, justifyContent: 'center' }}>
            <Text size={12} color={color.paper} style={{ textDecorationLine: 'underline' }}>
              Why am I seeing this?
            </Text>
          </Press>
        </View>

        <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0 }}>
          <GradientFill
            stops={[
              { offset: 0, color: '#000000', opacity: 0 },
              { offset: 0.3, color: '#000000', opacity: 0.75 },
              { offset: 1, color: '#000000', opacity: 0.75 },
            ]}
          />
          <Rise style={{ paddingTop: 16, paddingHorizontal: 16, paddingBottom: Math.max(insets.bottom, 34), gap: 10 }}>
            <Text size={22} weight={300} color={color.paper} accessibilityRole="header">
              {AD.headline}
            </Text>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {AD.shop.map((p) => (
                <Press key={p.n} accessibilityRole="link" accessibilityLabel={`${p.n}, ${p.p}`} onPress={() => router.push('/Product')} style={{ flex: 1, paddingVertical: 10, paddingHorizontal: 12, borderRadius: 14, backgroundColor: 'rgba(255,255,255,.14)', gap: 2 }}>
                  <Text size={13} color={color.paper}>
                    {p.n}
                  </Text>
                  <Text size={12} color={color.paper} style={{ opacity: 0.8 }}>
                    {p.p}
                  </Text>
                </Press>
              ))}
            </View>
            <Text size={11} color={color.paper} align="center" style={{ opacity: 0.8 }}>
              {AD.disclosure}
            </Text>
          </Rise>
        </View>
      </ScrollView>
    </Screen>
  );
}
