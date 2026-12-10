import React, { useEffect } from 'react';
import { Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import { Href, useRouter } from 'expo-router';
import Svg, { Defs, Mask, Rect as SvgRect } from 'react-native-svg';
import Animated, { Easing, FadeIn, ReduceMotion, useAnimatedStyle, useReducedMotion, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import { Press } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import type { Rect } from './Target';

export interface CoachStep {
  /** The Target id this tip points at. */
  key: string;
  title: string;
  body: string;
  /** Card below or above the hole. */
  place: 'above' | 'below';
  /** Corner radius of the hole. */
  radius: number;
}

export interface CoachMarksProps {
  steps: CoachStep[];
  /** Measured positions of the targets, by id. */
  rects: Record<string, Rect>;
  index: number;
  onNext: () => void;
  onBack: () => void;
  skipHref: Href;
  finalHref: Href;
  finalLabel: string;
}

const SCRIM = 'rgba(17,17,17,.72)';

/**
 * A guided tour over a frozen screen: a scrim with a rounded hole around the
 * current target, an ember pulse breathing around it, and a white card with
 * the tip, dots, Back / Next and the final link (design/CoachCapture.dc.html).
 * Tapping anywhere outside the card is "Next tip".
 */
export function CoachMarks({ steps, rects, index, onNext, onBack, skipHref, finalHref, finalLabel }: CoachMarksProps) {
  const router = useRouter();
  const { width: W, height: H } = useWindowDimensions();
  const reduce = useReducedMotion();
  const step = steps[index];
  const last = index === steps.length - 1;
  const hole = rects[step.key];
  const r = step.radius;
  const below = step.place === 'below';

  const k = useSharedValue(0);
  useEffect(() => {
    if (reduce) {
      k.set(0);
      return;
    }
    k.set(0);
    k.set(withRepeat(withTiming(1, { duration: 1600, easing: Easing.linear, reduceMotion: ReduceMotion.System }), -1, false));
  }, [k, reduce]);

  const hx = hole?.x ?? 0;
  const hy = hole?.y ?? 0;
  const hw = hole?.w ?? 0;
  const hh = hole?.h ?? 0;
  const pulse = useAnimatedStyle(() => ({
    left: hx - 6 * k.value,
    top: hy - 6 * k.value,
    width: hw + 12 * k.value,
    height: hh + 12 * k.value,
    borderRadius: r + 6 * k.value,
    borderColor: `rgba(232,149,122,${(1 - k.value).toFixed(2)})`,
  }));

  const cardPos = hole ? (below ? { top: hy + hh + 16 } : { bottom: H - hy + 16 }) : { top: H * 0.4 };
  const arrowX = Math.max(28, Math.min(W - 28, hx + hw / 2)) - 16 - 7;

  return (
    <View style={StyleSheet.absoluteFill}>
      <Pressable accessibilityRole="button" accessibilityLabel="Next tip" onPress={onNext} style={StyleSheet.absoluteFill} />
      <Svg pointerEvents="none" width={W} height={H} style={StyleSheet.absoluteFill}>
        <Defs>
          <Mask id="coach-hole">
            <SvgRect x={0} y={0} width={W} height={H} fill="#FFFFFF" />
            {hole ? <SvgRect x={hx} y={hy} width={hw} height={hh} rx={r} ry={r} fill="#000000" /> : null}
          </Mask>
        </Defs>
        <SvgRect x={0} y={0} width={W} height={H} fill={SCRIM} mask="url(#coach-hole)" />
      </Svg>
      {hole ? <Animated.View pointerEvents="none" style={[{ position: 'absolute', borderWidth: 2 }, pulse]} /> : null}

      <Animated.View
        key={step.key}
        entering={reduce ? undefined : FadeIn.duration(380)}
        accessibilityViewIsModal
        accessibilityRole="alert"
        style={[
          { position: 'absolute', left: 16, right: 16, backgroundColor: color.paper, borderRadius: 18, paddingTop: 12, paddingHorizontal: 16, paddingBottom: 14, shadowColor: '#000', shadowOpacity: 0.35, shadowRadius: 40, shadowOffset: { width: 0, height: 12 }, elevation: 12 },
          cardPos,
        ]}
      >
        {hole ? <View pointerEvents="none" style={{ position: 'absolute', left: arrowX, [below ? 'top' : 'bottom']: -7, width: 14, height: 14, backgroundColor: color.paper, transform: [{ rotate: '45deg' }] }} /> : null}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Label letterSpacing={1.4} color={color.oxblood}>
            {index + 1} of {steps.length}
          </Label>
          <Press accessibilityRole="link" onPress={() => router.replace(skipHref)} style={{ minHeight: 36, paddingHorizontal: 4, justifyContent: 'center' }}>
            <Label letterSpacing={1.6} color={color.sub}>
              Skip tour
            </Label>
          </Press>
        </View>
        <Text size={18} weight={500} accessibilityRole="header" style={{ marginTop: 2, marginBottom: 4 }}>
          {step.title}
        </Text>
        <Text size={14} lineHeight={1.45} color={color.body}>
          {step.body}
        </Text>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
          <View style={{ flexDirection: 'row', gap: 5 }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
            {steps.map((s, j) => (
              <View key={s.key} style={{ height: 6, borderRadius: 3, width: j === index ? 18 : 6, backgroundColor: j === index ? color.ink : color.lineStrong }} />
            ))}
          </View>
          <View style={{ flexDirection: 'row', gap: 6 }}>
            {index > 0 ? (
              <Press onPress={onBack} style={{ height: 38, paddingHorizontal: 14, borderRadius: 19, borderWidth: 1, borderColor: color.lineStrong, justifyContent: 'center' }}>
                <Label letterSpacing={1.2} color={color.ink}>
                  Back
                </Label>
              </Press>
            ) : null}
            {last ? (
              <Press accessibilityRole="link" haptic="light" onPress={() => router.replace(finalHref)} style={{ height: 38, paddingHorizontal: 18, borderRadius: 19, backgroundColor: color.oxblood, justifyContent: 'center' }}>
                <Label letterSpacing={1.2} color={color.paper}>
                  {finalLabel}
                </Label>
              </Press>
            ) : (
              <Press onPress={onNext} style={{ height: 38, paddingHorizontal: 18, borderRadius: 19, backgroundColor: color.ink, justifyContent: 'center' }}>
                <Label letterSpacing={1.2} color={color.paper}>
                  Next
                </Label>
              </Press>
            )}
          </View>
        </View>
      </Animated.View>
    </View>
  );
}
