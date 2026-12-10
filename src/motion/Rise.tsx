import React, { Children, isValidElement, useEffect } from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withSpring } from 'react-native-reanimated';
import { motion } from '@/theme/tokens';
import { spring } from './springs';

interface RiseItemProps {
  index: number;
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  /** Extra delay in ms added before this item's stagger slot. */
  baseDelay?: number;
  /** Remount this to replay the entrance. */
  replayKey?: string | number;
}

/**
 * One row of the `.ios-in` entrance: rises 14 pt and fades in on the smooth
 * spring, 45 ms after the previous row (first row starts at 40 ms).
 * With Reduce Motion on, the row appears in place.
 */
export function RiseItem({ index, children, style, baseDelay = motion.staggerStartMs }: RiseItemProps) {
  const reduce = useReducedMotion();
  const progress = useSharedValue(reduce ? 1 : 0);

  useEffect(() => {
    if (reduce) {
      progress.set(1);
      return;
    }
    const delay = baseDelay + Math.min(index, 8) * motion.staggerMs;
    progress.set(withDelay(delay, withSpring(1, spring.smooth)));
  }, [baseDelay, index, progress, reduce]);

  const animated = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ translateY: (1 - progress.value) * motion.riseDistance }],
  }));

  return <Animated.View style={[style, animated]}>{children}</Animated.View>;
}

interface RiseProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  baseDelay?: number;
}

/**
 * Staggers each direct child like the design's `.ios-in` container.
 * Wrap the children of a screen's main column in this.
 */
export function Rise({ children, style, baseDelay }: RiseProps) {
  const items = Children.toArray(children).filter(isValidElement);
  return (
    <Animated.View style={style}>
      {items.map((child, i) => (
        <RiseItem key={child.key ?? i} index={i} baseDelay={baseDelay}>
          {child}
        </RiseItem>
      ))}
    </Animated.View>
  );
}
