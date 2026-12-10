import React, { useEffect } from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withSequence, withTiming } from 'react-native-reanimated';
import { color } from '@/theme/tokens';

export interface PasscodeDotsProps {
  /** Total digits (the designs use 6). */
  length?: number;
  /** How many are filled. */
  filled: number;
  /** Fill color for entered digits. */
  on?: string;
  /** Outline color for empty slots. */
  off?: string;
  /** Paint every dot in the warning color. */
  error?: boolean;
  /** Bump this to shake the row (wrong passcode, mismatch). */
  shakeKey?: number;
  style?: StyleProp<ViewStyle>;
}

/**
 * Six 14 pt dots, 16 pt apart, as on AppLock and PasscodeSetup. Filled dots are
 * solid, empty ones a 1.5 pt ring; the row shakes 6 pt when shakeKey changes.
 */
export function PasscodeDots({ length = 6, filled, on = color.ink, off = color.muted, error, shakeKey = 0, style }: PasscodeDotsProps) {
  const reduce = useReducedMotion();
  const x = useSharedValue(0);
  useEffect(() => {
    if (!shakeKey || reduce) return;
    x.set(withSequence(withTiming(6, { duration: 60 }), withTiming(-6, { duration: 60 }), withTiming(4, { duration: 60 }), withTiming(0, { duration: 60 })));
  }, [shakeKey, reduce, x]);
  const animated = useAnimatedStyle(() => ({ transform: [{ translateX: x.get() }] }));
  return (
    <Animated.View accessible={false} importantForAccessibility="no-hide-descendants" style={[{ flexDirection: 'row', gap: 16 }, animated, style]}>
      {Array.from({ length }, (_, i) => {
        const isOn = i < filled;
        return (
          <View
            key={i}
            style={{
              width: 14,
              height: 14,
              borderRadius: 7,
              backgroundColor: error ? color.warning : isOn ? on : 'transparent',
              borderWidth: error || isOn ? 0 : 1.5,
              borderColor: off,
            }}
          />
        );
      })}
    </Animated.View>
  );
}
