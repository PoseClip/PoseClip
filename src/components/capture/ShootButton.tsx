import React, { useEffect } from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import Animated, { interpolate, interpolateColor, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { Press } from '@/ui';
import { color } from '@/theme/tokens';
import { spring } from '@/motion';

export interface ShootButtonProps {
  onPress: () => void;
  /** Inner disc becomes a small oxblood square while a clip records. */
  recording?: boolean;
  /** Outer ring diameter. Capture uses 74, Angle Proof 70. */
  size?: number;
  /** Inner disc diameter. Capture 60, Angle Proof 56. */
  inner?: number;
  accessibilityLabel: string;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

/**
 * The shutter: a 2 pt white ring with a white disc that settles with the
 * bouncy spring when pressed (DESIGN_TOKENS: "switch knobs and the shoot
 * button, one soft overshoot") and shrinks to an oxblood square while recording.
 */
export function ShootButton({ onPress, recording = false, size = 74, inner = 60, accessibilityLabel, disabled, style }: ShootButtonProps) {
  const press = useSharedValue(1);
  const rec = useSharedValue(recording ? 1 : 0);

  useEffect(() => {
    rec.set(withSpring(recording ? 1 : 0, spring.snappy));
  }, [recording, rec]);

  const discStyle = useAnimatedStyle(() => ({
    width: inner,
    height: inner,
    borderRadius: interpolate(rec.value, [0, 1], [inner / 2, 10]),
    backgroundColor: interpolateColor(rec.value, [0, 1], [color.paper, color.oxblood]),
    transform: [{ scale: press.value * interpolate(rec.value, [0, 1], [1, 0.55]) }],
  }));

  return (
    <Press
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ busy: recording }}
      disabled={disabled}
      pressScale={1}
      haptic="medium"
      onPressIn={() => press.set(withSpring(0.86, spring.bouncy))}
      onPressOut={() => press.set(withSpring(1, spring.bouncy))}
      onPress={onPress}
      style={[{ width: size, height: size, borderRadius: size / 2, borderWidth: 2, borderColor: color.paper, alignItems: 'center', justifyContent: 'center' }, style]}
    >
      <Animated.View style={discStyle} />
    </Press>
  );
}
