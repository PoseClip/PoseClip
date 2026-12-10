import React, { useCallback, useState } from 'react';
import { Platform, Insets, LayoutChangeEvent, Pressable, PressableProps, StyleProp, ViewStyle, GestureResponderEvent } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { hit, motion } from '@/theme/tokens';
import { spring } from '@/motion/springs';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export interface PressProps extends Omit<PressableProps, 'style'> {
  style?: StyleProp<ViewStyle>;
  /** Scale on press. Defaults to 0.97 (tab bar items use 0.9). */
  pressScale?: number;
  /** Light haptic on press. Use only on meaningful moments. */
  haptic?: boolean | 'light' | 'medium' | 'selection';
  children?: React.ReactNode;
}

/**
 * The one tappable primitive. Scales to 97% on touch-down with the snappy
 * spring, and grows its hit area to at least 44 × 44 pt when the visual is
 * smaller (LAYOUT_AND_HIG.md). Pass accessibilityLabel for icon-only buttons.
 */
export function Press({
  style,
  pressScale = motion.pressScale,
  haptic,
  onPressIn,
  onPressOut,
  onPress,
  onLayout,
  hitSlop,
  accessibilityRole = 'button',
  disabled,
  children,
  ...rest
}: PressProps) {
  const scale = useSharedValue(1);
  const [autoSlop, setAutoSlop] = useState<Insets | undefined>(undefined);

  const handleLayout = useCallback(
    (e: LayoutChangeEvent) => {
      onLayout?.(e);
      if (hitSlop !== undefined) return;
      const { width, height } = e.nativeEvent.layout;
      const dx = Math.max(0, (hit.min - width) / 2);
      const dy = Math.max(0, (hit.min - height) / 2);
      if (dx > 0 || dy > 0) setAutoSlop({ top: dy, bottom: dy, left: dx, right: dx });
      else setAutoSlop(undefined);
    },
    [hitSlop, onLayout],
  );

  const animated = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return (
    <AnimatedPressable
      {...rest}
      disabled={disabled}
      accessibilityRole={accessibilityRole}
      accessibilityState={{ disabled: !!disabled, ...(rest.accessibilityState ?? {}) }}
      hitSlop={hitSlop ?? autoSlop}
      onLayout={handleLayout}
      onPressIn={(e: GestureResponderEvent) => {
        scale.set(withSpring(pressScale, spring.snappy));
        onPressIn?.(e);
      }}
      onPressOut={(e: GestureResponderEvent) => {
        scale.set(withSpring(1, spring.snappy));
        onPressOut?.(e);
      }}
      onPress={(e: GestureResponderEvent) => {
        if (haptic && Platform.OS !== 'web') {
          if (haptic === 'selection') void Haptics.selectionAsync();
          else void Haptics.impactAsync(haptic === 'medium' ? Haptics.ImpactFeedbackStyle.Medium : Haptics.ImpactFeedbackStyle.Light);
        }
        onPress?.(e);
      }}
      style={[style, animated, disabled ? { opacity: 0.4 } : null]}
    >
      {children}
    </AnimatedPressable>
  );
}
