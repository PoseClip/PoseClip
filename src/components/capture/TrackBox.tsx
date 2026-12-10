import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { color } from '@/theme/tokens';
import { spring, timing } from '@/motion';

export interface TrackBoxProps {
  /** Shown while the camera "sees" the angle. */
  visible: boolean;
  /** Detail shot: the box moves up and widens around one piece. */
  close?: boolean;
  /** Corner stroke. White, oxblood while recording. */
  stroke?: string;
}

/** Fractions of the viewfinder the box covers: left, right, top, bottom. */
const WIDE = { l: 0.3, r: 0.3, t: 0.07, b: 0.04 };
const CLOSE = { l: 0.08, r: 0.08, t: 0.04, b: 0.4 };

/**
 * Four 22 pt corner brackets that frame the figure, moving on the snappy
 * spring between the full-body and detail positions. Fills its parent.
 */
export function TrackBox({ visible, close = false, stroke = color.paper }: TrackBoxProps) {
  const [box, setBox] = useState({ w: 0, h: 0 });
  const opacity = useSharedValue(visible ? 1 : 0);
  const l = useSharedValue(0);
  const r = useSharedValue(0);
  const t = useSharedValue(0);
  const b = useSharedValue(0);

  useEffect(() => {
    opacity.set(withTiming(visible ? 1 : 0, timing.color));
  }, [visible, opacity]);

  useEffect(() => {
    if (!box.w) return;
    const f = close ? CLOSE : WIDE;
    l.set(withSpring(box.w * f.l, spring.snappy));
    r.set(withSpring(box.w * f.r, spring.snappy));
    t.set(withSpring(box.h * f.t, spring.snappy));
    b.set(withSpring(box.h * f.b, spring.snappy));
  }, [box, close, l, r, t, b]);

  const frame = useAnimatedStyle(() => ({ opacity: opacity.value, left: l.value, right: r.value, top: t.value, bottom: b.value }));
  const corner = (pos: 'tl' | 'tr' | 'bl' | 'br') => ({
    position: 'absolute' as const,
    width: 22,
    height: 22,
    borderColor: stroke,
    [pos[0] === 't' ? 'top' : 'bottom']: 0,
    [pos[1] === 'l' ? 'left' : 'right']: 0,
    [pos[0] === 't' ? 'borderTopWidth' : 'borderBottomWidth']: 2,
    [pos[1] === 'l' ? 'borderLeftWidth' : 'borderRightWidth']: 2,
  });

  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }} onLayout={(e) => setBox({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })}>
      {box.w > 0 ? (
        <Animated.View style={[{ position: 'absolute' }, frame]}>
          <View style={corner('tl')} />
          <View style={corner('tr')} />
          <View style={corner('bl')} />
          <View style={corner('br')} />
        </Animated.View>
      ) : null}
    </View>
  );
}
