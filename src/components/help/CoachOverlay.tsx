import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { Pressable, StyleProp, View, ViewStyle, useWindowDimensions } from 'react-native';
import { Href, useRouter } from 'expo-router';
import Svg, { Defs, Mask, Rect } from 'react-native-svg';
import Animated, { Easing, ReduceMotion, useAnimatedStyle, useReducedMotion, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import { Press } from '@/ui';
import { RiseItem } from '@/motion';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

/** A hole in the coach-mark scrim, in screen points. */
export interface CoachRect {
  x: number;
  y: number;
  w: number;
  h: number;
  /** Corner radius. */
  r?: number;
}

/** One tip of a tour (design/CoachFeed, CoachSeller `STEPS`). The hole comes from a measured target with the same key. */
export interface CoachStep {
  key: string;
  title: string;
  body: string;
  /** Card below or above the hole. */
  place: 'below' | 'above';
}

type Report = (key: string, rect: CoachRect) => void;
const TargetsContext = createContext<Report>(() => {});

/** Collects the on-screen rectangles of the elements a tour points at. */
export function useCoachRects() {
  const [rects, setRects] = useState<Record<string, CoachRect>>({});
  const report = useCallback<Report>((key, rect) => {
    setRects((prev) => {
      const p = prev[key];
      if (p && p.x === rect.x && p.y === rect.y && p.w === rect.w && p.h === rect.h && p.r === rect.r) return prev;
      return { ...prev, [key]: rect };
    });
  }, []);
  return { rects, report };
}

/** Provides `report` to the CoachTargets inside a backdrop. */
export function CoachTargets({ report, children }: { report: Report; children: React.ReactNode }) {
  return <TargetsContext.Provider value={report}>{children}</TargetsContext.Provider>;
}

export interface CoachTargetProps {
  id: string;
  /** Extra space around the element inside the hole (design: hole − element). */
  pad?: number | { x: number; y: number };
  r?: number;
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
}

/** Wrap the element a tip points at; its window position is measured and reported under `id`. */
export function CoachTarget({ id, pad = 4, r = 14, style, children }: CoachTargetProps) {
  const report = useContext(TargetsContext);
  const ref = useRef<React.ComponentRef<typeof View>>(null);
  const px = typeof pad === 'number' ? pad : pad.x;
  const py = typeof pad === 'number' ? pad : pad.y;
  const measure = useCallback(() => {
    ref.current?.measureInWindow((x, y, w, h) => {
      if (w === 0 && h === 0) return;
      report(id, { x: x - px, y: y - py, w: w + px * 2, h: h + py * 2, r });
    });
  }, [id, px, py, r, report]);
  return (
    <View ref={ref} collapsable={false} onLayout={measure} style={style}>
      {children}
    </View>
  );
}

/** Reports a rectangle computed by the parent (for targets inside shared components that can't be wrapped). */
export function useReportRect(key: string, rect: CoachRect | null) {
  const report = useContext(TargetsContext);
  const x = rect?.x,
    y = rect?.y,
    w = rect?.w,
    h = rect?.h,
    r = rect?.r;
  useEffect(() => {
    if (x === undefined || y === undefined || w === undefined || h === undefined) return;
    report(key, { x, y, w, h, r });
  }, [key, x, y, w, h, r, report]);
}

export interface CoachOverlayProps {
  steps: CoachStep[];
  index: number;
  onIndex: (i: number) => void;
  /** Rect of the current step's target; null dims the whole screen. */
  hole: CoachRect | null;
  /** "Skip tour" destination. */
  skipHref: Href;
  /** The last step's oxblood button. */
  finalHref: Href;
  finalLabel: string;
}

const SCRIM = 'rgba(17,17,17,.72)';

/**
 * The coach-mark overlay: a dimmed scrim with a rounded hole over the target, an
 * ember ring pulsing out of it, and a white card (count, Skip tour, title, body,
 * dots, Back / Next or the final action). Tapping anywhere on the scrim goes to the next tip.
 */
export function CoachOverlay({ steps, index, onIndex, hole, skipHref, finalHref, finalLabel }: CoachOverlayProps) {
  const router = useRouter();
  const { width, height } = useWindowDimensions();
  const step = steps[index];
  const last = index === steps.length - 1;
  const below = step.place === 'below';
  const next = () => {
    if (!last) onIndex(index + 1);
  };
  const h = hole ?? { x: width / 2 - 20, y: height / 2 - 20, w: 40, h: 40, r: 20 };
  const r = h.r ?? 14;
  const cardTop = below ? h.y + h.h + 16 : undefined;
  const cardBottom = below ? undefined : height - h.y + 16;
  const ax = Math.max(28, Math.min(width - 28, h.x + h.w / 2)) - 16 - 7;

  return (
    <View style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, zIndex: 20 }}>
      <Pressable accessibilityRole="button" accessibilityLabel="Next tip" onPress={next} style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }}>
        <Svg width={width} height={height} accessible={false} importantForAccessibility="no">
          {hole ? (
            <Defs>
              <Mask id="coach-hole" maskUnits="userSpaceOnUse" x={0} y={0} width={width} height={height}>
                <Rect x={0} y={0} width={width} height={height} fill="#FFFFFF" />
                <Rect x={h.x} y={h.y} width={h.w} height={h.h} rx={r} ry={r} fill="#000000" />
              </Mask>
            </Defs>
          ) : null}
          <Rect x={0} y={0} width={width} height={height} fill={SCRIM} mask={hole ? 'url(#coach-hole)' : undefined} />
        </Svg>
      </Pressable>
      {hole ? <PulseRing rect={h} /> : null}

      <RiseItem key={index} index={0} baseDelay={0}>
        <View
          accessibilityViewIsModal
          accessibilityLabel={`${step.title}. ${step.body}`}
          style={{
            position: 'absolute',
            left: 16,
            right: 16,
            top: cardTop,
            bottom: cardBottom,
            backgroundColor: color.paper,
            borderRadius: 18,
            paddingTop: 12,
            paddingHorizontal: 16,
            paddingBottom: 14,
            shadowColor: '#000',
            shadowOpacity: 0.35,
            shadowRadius: 20,
            shadowOffset: { width: 0, height: 12 },
            elevation: 12,
          }}
        >
          <View accessible={false} style={{ position: 'absolute', left: ax, top: below ? -7 : undefined, bottom: below ? undefined : -7, width: 14, height: 14, backgroundColor: color.paper, transform: [{ rotate: '45deg' }] }} />
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Label color={color.oxblood}>{`${index + 1} of ${steps.length}`}</Label>
            <Press accessibilityRole="link" accessibilityLabel="Skip tour" pressScale={1} onPress={() => router.navigate(skipHref)} style={{ minHeight: 36, paddingHorizontal: 4, justifyContent: 'center' }}>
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
            <View accessible={false} style={{ flexDirection: 'row', gap: 5 }}>
              {steps.map((s, j) => (
                <View key={s.key} style={{ height: 6, borderRadius: 3, width: j === index ? 18 : 6, backgroundColor: j === index ? color.ink : color.lineStrong }} />
              ))}
            </View>
            <View style={{ flexDirection: 'row', gap: 6 }}>
              {index > 0 ? (
                <Press accessibilityLabel="Back" onPress={() => onIndex(index - 1)} style={{ height: 38, paddingHorizontal: 14, borderRadius: 19, borderWidth: 1, borderColor: color.lineStrong, alignItems: 'center', justifyContent: 'center' }}>
                  <Label letterSpacing={1.2}>Back</Label>
                </Press>
              ) : null}
              {!last ? (
                <Press accessibilityLabel="Next" onPress={next} style={{ height: 38, paddingHorizontal: 18, borderRadius: 19, backgroundColor: color.ink, alignItems: 'center', justifyContent: 'center' }}>
                  <Label letterSpacing={1.2} color={color.paper}>
                    Next
                  </Label>
                </Press>
              ) : (
                <Press accessibilityRole="link" accessibilityLabel={finalLabel} haptic="light" onPress={() => router.push(finalHref)} style={{ height: 38, paddingHorizontal: 18, borderRadius: 19, backgroundColor: color.oxblood, alignItems: 'center', justifyContent: 'center' }}>
                  <Label letterSpacing={1.2} color={color.paper}>
                    {finalLabel}
                  </Label>
                </Press>
              )}
            </View>
          </View>
        </View>
      </RiseItem>
    </View>
  );
}

/** The ember ring that grows 6 pt out of the hole while fading, every 1.6 s. Still with Reduce Motion. */
function PulseRing({ rect }: { rect: CoachRect }) {
  const reduce = useReducedMotion();
  const k = useSharedValue(0);
  useEffect(() => {
    if (reduce) {
      k.set(0.3);
      return;
    }
    k.set(0);
    k.set(withRepeat(withTiming(1, { duration: 1600, easing: Easing.linear, reduceMotion: ReduceMotion.System }), -1, false));
  }, [k, reduce]);
  const r = rect.r ?? 14;
  const a = useAnimatedStyle(() => ({
    left: rect.x - 6 * k.value,
    top: rect.y - 6 * k.value,
    width: rect.w + 12 * k.value,
    height: rect.h + 12 * k.value,
    borderRadius: r + 6 * k.value,
    opacity: 1 - k.value,
  }));
  return <Animated.View pointerEvents="none" accessible={false} style={[{ position: 'absolute', borderWidth: 2, borderColor: color.ember }, a]} />;
}
