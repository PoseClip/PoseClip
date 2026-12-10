import React from 'react';
import { View } from 'react-native';
import Svg, { Path, Rect, Circle } from 'react-native-svg';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

const ROUTE = 'M40 160 C120 160 110 70 200 80 S300 40 350 44';

/** Length of the route path, sampled once (react-native-svg has no pathLength). */
const ROUTE_LENGTH = (() => {
  const cubic = (p0: number[], p1: number[], p2: number[], p3: number[], t: number) => {
    const u = 1 - t;
    return [u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0], u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]];
  };
  // Second segment is an S command: its first control point mirrors the previous one (110,70 → 290,90).
  const segs: number[][][] = [
    [
      [40, 160],
      [120, 160],
      [110, 70],
      [200, 80],
    ],
    [
      [200, 80],
      [290, 90],
      [300, 40],
      [350, 44],
    ],
  ];
  let len = 0;
  for (const [p0, p1, p2, p3] of segs) {
    let prev = p0;
    for (let i = 1; i <= 64; i++) {
      const p = cubic(p0, p1, p2, p3, i / 64);
      len += Math.hypot(p[0] - prev[0], p[1] - prev[1]);
      prev = p;
    }
  }
  return len;
})();

/**
 * The 200 pt map sketch from TrackPackage: gray street grid, dotted route from the
 * UPS facility (square) to home (oxblood pin), with the traveled part drawn in ink.
 * `progress` 0–1. Decorative: hidden from VoiceOver.
 */
export function MapSketch({ progress, from = 'Secaucus, NJ', to = 'Home · Brooklyn' }: { progress: number; from?: string; to?: string }) {
  const p = Math.min(1, Math.max(0, progress));
  return (
    <View accessible={false} importantForAccessibility="no-hide-descendants" style={{ height: 200, backgroundColor: color.surface, overflow: 'hidden' }}>
      <Svg width="100%" height={200} viewBox="0 0 390 200" preserveAspectRatio="none" style={{ position: 'absolute', left: 0, top: 0 }}>
        <Path d="M0 60 H390 M0 140 H390 M90 0 V200 M230 0 V200 M320 0 V200" stroke="#E2E2DE" strokeWidth={10} fill="none" />
        <Path d={ROUTE} stroke={color.lineStrong} strokeWidth={4} fill="none" strokeDasharray="2 8" strokeLinecap="round" />
        {p > 0 ? <Path d={ROUTE} stroke={color.ink} strokeWidth={4} fill="none" strokeLinecap="round" strokeDasharray={`${ROUTE_LENGTH * p} ${ROUTE_LENGTH}`} /> : null}
        <Rect x={30} y={150} width={20} height={20} fill={color.ink} />
        <Circle cx={350} cy={44} r={12} fill={color.oxblood} />
        <Path d="M344 46 l6 -7 l6 7 v6 h-12 z" fill={color.paper} />
      </Svg>
      <Text size={11} color={color.sub} style={{ position: 'absolute', left: 14, bottom: 10 }}>
        {from}
      </Text>
      <Text size={11} color={color.sub} style={{ position: 'absolute', right: 14, top: 64 }}>
        {to}
      </Text>
    </View>
  );
}
