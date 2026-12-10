import React, { useEffect } from 'react';
import { DimensionValue, StyleProp, View, ViewStyle } from 'react-native';
import Animated, { Easing, ReduceMotion, useAnimatedStyle, useReducedMotion, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import { Press } from '@/ui';
import { color } from '@/theme/tokens';
import { STAGE } from './layout';
import type { FeedPiece } from './types';

/** The `pc-pulse` ring: 20 pt, scales to 2.2× while fading out, every 1.8 s. Still with Reduce Motion. */
export function PulseRing({ color: c = color.paper }: { color?: string }) {
  const reduce = useReducedMotion();
  const p = useSharedValue(0);
  useEffect(() => {
    if (reduce) {
      p.set(0);
      return;
    }
    p.set(withRepeat(withTiming(1, { duration: 1800, easing: Easing.out(Easing.quad), reduceMotion: ReduceMotion.System }), -1, false));
  }, [p, reduce]);
  const a = useAnimatedStyle(() => ({
    opacity: 0.7 * (1 - p.value),
    transform: [{ scale: 1 + 1.2 * p.value }],
  }));
  return <Animated.View pointerEvents="none" style={[{ position: 'absolute', width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: c }, a]} />;
}

export interface PieceHotspotsProps {
  pieces: FeedPiece[];
  selectedId: string | null;
  /** Tapping the selected piece again passes null (closes the card). */
  onSelect: (id: string | null) => void;
  /** Positions the 390 × 414 stage; the parent gives top/bottom. */
  style?: StyleProp<ViewStyle>;
}

const pct = (v: number, of: number): DimensionValue => `${(v / of) * 100}%`;

/**
 * Tappable dots over the pieces of the hero figure. The stage keeps the
 * design's 390 : 414 aspect ratio and hotspots are placed as percentages of it,
 * so they land on the figure at any screen size. Idle dots pulse until one is picked.
 */
export function PieceHotspots({ pieces, selectedId, onSelect, style }: PieceHotspotsProps) {
  const idle = selectedId === null;
  return (
    <View pointerEvents="box-none" style={[{ position: 'absolute', left: 0, right: 0, alignItems: 'center', zIndex: 2 }, style]}>
      <View pointerEvents="box-none" style={{ height: '100%', aspectRatio: STAGE.width / STAGE.height }}>
        {pieces.map((p) => {
          const on = selectedId === p.id;
          const [l, t, w, h] = p.box;
          return (
            <Press
              key={p.id}
              accessibilityLabel={`${p.cat}: ${p.brand}, ${p.price}`}
              accessibilityState={{ selected: on }}
              pressScale={1}
              haptic="selection"
              onPress={() => onSelect(on ? null : p.id)}
              style={{
                position: 'absolute',
                left: pct(l, STAGE.width),
                top: pct(t - STAGE.top, STAGE.height),
                width: pct(w, STAGE.width),
                height: pct(h, STAGE.height),
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: on ? 12 : 0,
                borderWidth: on ? 1.5 : 0,
                borderStyle: 'dashed',
                borderColor: 'rgba(26,26,26,.6)',
              }}
            >
              {idle ? <PulseRing /> : null}
              <View
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: 10,
                  borderWidth: 2,
                  borderColor: color.paper,
                  backgroundColor: on ? color.ink : 'rgba(255,255,255,.55)',
                  shadowColor: '#000',
                  shadowOpacity: 0.35,
                  shadowRadius: 3,
                  shadowOffset: { width: 0, height: 1 },
                  elevation: 2,
                }}
              />
            </Press>
          );
        })}
      </View>
    </View>
  );
}
