import React, { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import Svg, { Path } from 'react-native-svg';
import Animated, { Easing, ReduceMotion, useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';
import { Press, Screen } from '@/ui';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { useSession } from '@/state/session';

/**
 * Start 0 · Splash (design/Splash.dc.html).
 * The Angle-Clip mark swings in like cloth settling (damped cosine over 2.2 s),
 * a thin loading bar fills, then the app continues. Tap anywhere to skip.
 * Returning members skip the capacity notice and land on the feed.
 */
const SPLASH_MS = 2200;

function geom(deg: number) {
  const V = { x: 22, y: 74 };
  const a = (deg * Math.PI) / 180;
  const L = 58;
  const r = 7;
  const R = 22;
  const back = 26;
  const u = { x: Math.cos(a), y: -Math.sin(a) };
  const n = { x: Math.sin(a), y: Math.cos(a) };
  const T = { x: V.x + L * u.x, y: V.y + L * u.y };
  const T2 = { x: T.x + 2 * r * n.x, y: T.y + 2 * r * n.y };
  const P = { x: V.x + 2 * r * n.x + back * u.x, y: V.y + 2 * r * n.y + back * u.y };
  const f = (v: number) => v.toFixed(2);
  return {
    d: `M80 74 H22 L${f(T.x)} ${f(T.y)} A${r} ${r} 0 0 1 ${f(T2.x)} ${f(T2.y)} L${f(P.x)} ${f(P.y)}`,
    arc: `M${V.x + R} ${V.y} A${R} ${R} 0 0 0 ${f(V.x + R * u.x)} ${f(V.y + R * u.y)}`,
  };
}

export default function SplashScreen() {
  const router = useRouter();
  const reduce = useReducedMotion();
  const access = useSession((s) => s.access);
  const [t, setT] = useState(reduce ? 2.2 : 0);
  const load = useSharedValue(0);
  const done = useRef(false);

  const next = () => {
    if (done.current) return;
    done.current = true;
    router.replace(access === 'member' ? '/Main' : '/Welcome');
  };

  useEffect(() => {
    load.set(withTiming(1, { duration: SPLASH_MS, easing: Easing.out(Easing.quad), reduceMotion: ReduceMotion.Never }));
    const timer = setTimeout(next, SPLASH_MS + 150);
    if (reduce) return () => clearTimeout(timer);
    const start = Date.now();
    const tick = setInterval(() => {
      const nt = Math.min(2.2, (Date.now() - start) / 1000);
      setT(nt);
      if (nt >= 2.2) clearInterval(tick);
    }, 30);
    return () => {
      clearInterval(tick);
      clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const deg = 50 - 44 * Math.exp(-2.6 * t) * Math.cos(5.5 * t);
  const g = geom(Math.max(4, deg));
  const bar = useAnimatedStyle(() => ({ width: `${load.get() * 100}%` }));

  return (
    <Screen dark>
      <Press accessibilityLabel="POSECLIP. Tap to continue" pressScale={1} onPress={next} style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Svg width={150} height={150} viewBox="0 0 96 96" accessible={false}>
          <Path d={g.d} fill="none" stroke={color.paper} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
          <Path d={g.arc} fill="none" stroke="#C9726A" strokeWidth={5} strokeLinecap="round" />
        </Svg>
        <Text size={30} weight={500} letterSpacing={10} color={color.paper} style={{ marginTop: 26, paddingLeft: 10 }}>
          POSECLIP
        </Text>
        <Label letterSpacing={2.7} color={color.darkText} style={{ position: 'absolute', bottom: 92 }}>
          Every outfit · Every angle
        </Label>
        <View style={{ position: 'absolute', bottom: 70, width: 120, height: 2, backgroundColor: '#2E2E2C', overflow: 'hidden' }}>
          <Animated.View style={[{ height: '100%', backgroundColor: color.paper }, bar]} />
        </View>
      </Press>
    </Screen>
  );
}
