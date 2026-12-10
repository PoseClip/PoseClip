import React, { useEffect } from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withSpring } from 'react-native-reanimated';
import { spring } from './springs';

interface HeroProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

/**
 * The `.ios-hero` entrance for the big image or figure on a screen:
 * fades in from 96.5% scale and 10 pt lower, anchored at the bottom center, 760 ms.
 */
export function Hero({ children, style }: HeroProps) {
  const reduce = useReducedMotion();
  const p = useSharedValue(reduce ? 1 : 0);
  useEffect(() => {
    p.set(reduce ? 1 : withSpring(1, { ...spring.smooth, duration: 760 }));
  }, [p, reduce]);
  const animated = useAnimatedStyle(() => ({
    opacity: p.value,
    transform: [{ translateY: (1 - p.value) * 10 }, { scale: 0.965 + 0.035 * p.value }],
  }));
  return <Animated.View style={[style, animated]}>{children}</Animated.View>;
}
