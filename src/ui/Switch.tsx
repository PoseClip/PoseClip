import React, { useEffect } from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { Press } from './Press';
import { color } from '@/theme/tokens';
import { spring, timing } from '@/motion/springs';

export interface SwitchProps {
  value: boolean;
  onValueChange: (next: boolean) => void;
  accessibilityLabel: string;
  disabled?: boolean;
  /** Track size. The design uses 48 × 28 in settings rows and 42 × 24 inside sheets. */
  size?: 'm' | 's';
  /** Track color when on. Defaults to ink. */
  onColor?: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * The design's switch: ink track when on, lineStrong when off, white knob that
 * settles with the bouncy spring. Sits inside a 44 pt-tall row (hit area grows automatically).
 */
export function Switch({ value, onValueChange, accessibilityLabel, disabled, size = 'm', onColor = color.ink, style }: SwitchProps) {
  const w = size === 'm' ? 48 : 42;
  const h = size === 'm' ? 28 : 24;
  const pad = size === 'm' ? 2 : 3;
  const knob = h - pad * 2;
  const travel = w - pad * 2 - knob;
  const x = useSharedValue(value ? travel : 0);
  const t = useSharedValue(value ? 1 : 0);

  useEffect(() => {
    x.set(withSpring(value ? travel : 0, spring.bouncy));
    t.set(withTiming(value ? 1 : 0, timing.color));
  }, [value, travel, x, t]);

  const knobStyle = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }] }));
  const trackStyle = useAnimatedStyle(() => ({ backgroundColor: t.value > 0.5 ? onColor : color.lineStrong }));

  return (
    <Press
      accessibilityRole="switch"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ checked: value }}
      disabled={disabled}
      pressScale={1}
      onPress={() => onValueChange(!value)}
      style={style}
    >
      <Animated.View style={[{ width: w, height: h, borderRadius: h / 2, padding: pad }, trackStyle]}>
        <Animated.View style={[{ width: knob, height: knob, borderRadius: knob / 2, backgroundColor: color.paper }, knobStyle]} />
      </Animated.View>
    </Press>
  );
}
