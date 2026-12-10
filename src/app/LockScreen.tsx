import React, { useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { Screen, Press, AngleClipMark, Icon } from '@/ui';
import { RiseItem } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';

/**
 * Alerts on the lock screen (design/LockScreen.dc.html).
 * A lock-screen preview: date, 9:41, then five POSECLIP alerts arrive one every 1.4 s,
 * newest on top; each opens its screen. "Replay alerts" starts over. No search params.
 * Deviation: a 44 pt Close button sits at the top-left (the design has no way back).
 */
const N: { title: string; body: string; href: Href }[] = [
  { title: 'Live now · Maison Verre', body: 'Winter tailoring, part 2 just dropped. 12 pieces, sizes going fast.', href: '/DropLive' },
  { title: 'Collab in 1 hour', body: 'Halden × Arc Studio loafer drops at 12 PM. 3,410 people waiting.', href: '/Drops' },
  { title: 'Runway is live', body: 'Studio Halden SS27 is streaming now. Shop the looks as they walk.', href: '/Runway' },
  { title: 'Out for delivery', body: 'Your Maison Verre order arrives today by 8 PM.', href: '/TrackPackage' },
  { title: 'Back in your size', body: 'Sheer knit tank in Cream, size S is in stock again.', href: '/Product' },
];
const WHEN = ['now', '2m ago', '9m ago', '24m ago', '1h ago'];
const BG = '#161615';

export default function LockScreenScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [n, setN] = useState(1);

  useEffect(() => {
    const t = setInterval(() => setN((v) => (v < N.length ? v + 1 : v)), 1400);
    return () => clearInterval(t);
  }, []);

  const shown = N.slice(0, n).reverse();
  const close = () => (router.canGoBack() ? router.back() : router.replace('/AlertSettings'));

  return (
    <Screen dark background={BG}>
      <Svg style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }} width="100%" height="100%" accessible={false} importantForAccessibility="no">
        <Defs>
          <LinearGradient id="lock" x1="0.1" y1="0" x2="0.9" y2="1">
            <Stop offset="0" stopColor={color.sub} />
            <Stop offset="0.55" stopColor={color.darkStage} />
            <Stop offset="1" stopColor={BG} />
          </LinearGradient>
        </Defs>
        <Rect x="0" y="0" width="100%" height="100%" fill="url(#lock)" />
      </Svg>
      <Press accessibilityLabel="Close" onPress={close} style={{ position: 'absolute', top: insets.top, left: 4, width: 44, height: 44, alignItems: 'center', justifyContent: 'center', zIndex: 2 }}>
        <Icon name="close" size={20} color={color.paper} strokeWidth={1.5} />
      </Press>
      <View style={{ position: 'absolute', top: Math.max(insets.top, 59) + 11, left: 0, right: 0, alignItems: 'center' }}>
        <Text size={16} color={color.paper} style={{ opacity: 0.85 }}>
          Thursday, December 4
        </Text>
        <Text size={84} weight={300} lineHeight={1} color={color.paper} style={{ marginTop: 4 }}>
          9:41
        </Text>
      </View>
      <ScrollView
        accessibilityLabel="Notifications"
        accessibilityLiveRegion="polite"
        showsVerticalScrollIndicator={false}
        style={{ position: 'absolute', top: Math.max(insets.top, 59) + 181, left: 10, right: 10, bottom: Math.max(insets.bottom, 34) + 56 }}
        contentContainerStyle={{ gap: 8 }}
      >
        {shown.map((x, i) => (
          <RiseItem key={x.title} index={0} baseDelay={0}>
            <Press accessibilityLabel={`${x.title}. ${x.body}. ${WHEN[i]}`} pressScale={0.98} onPress={() => router.push(x.href)} style={{ flexDirection: 'row', gap: 10, padding: 12, borderRadius: 20, backgroundColor: 'rgba(246,245,242,.86)' }}>
              <View style={{ width: 38, height: 38, borderRadius: 10, backgroundColor: BG, alignItems: 'center', justifyContent: 'center' }}>
                <AngleClipMark size={24} ink={color.paper} arc={color.ember} weight={10} arcWeight={7} />
              </View>
              <View style={{ flex: 1, gap: 1 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8 }}>
                  <Text size={13} weight={600} style={{ flexShrink: 1 }}>
                    {x.title}
                  </Text>
                  <Text size={12} color={color.sub}>
                    {WHEN[i]}
                  </Text>
                </View>
                <Text size={13} lineHeight={1.35}>
                  {x.body}
                </Text>
              </View>
            </Press>
          </RiseItem>
        ))}
      </ScrollView>
      <View style={{ position: 'absolute', left: 0, right: 0, bottom: Math.max(insets.bottom, 34) + 4, alignItems: 'center' }}>
        <Press onPress={() => setN(1)} style={{ height: 36, paddingHorizontal: 16, borderRadius: 18, borderWidth: 1, borderColor: 'rgba(255,255,255,.5)', alignItems: 'center', justifyContent: 'center' }}>
          <Label color={color.paper}>Replay alerts</Label>
        </Press>
      </View>
    </Screen>
  );
}
