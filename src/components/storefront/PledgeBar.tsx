import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { spring } from '@/motion';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export const FUNDED_GREEN = '#2E6B3A';

export interface PledgeBarProps {
  count: number;
  goal: number;
}

/**
 * Made to Demand progress: a 10 pt rounded bar that eases to count/goal on the
 * smooth spring (oxblood until funded, then green), "37 of 50 pre-orders" and
 * "13 more to make it" / "Funded ✓ going into production".
 */
export function PledgeBar({ count, goal }: PledgeBarProps) {
  const funded = count >= goal;
  const [w, setW] = useState(0);
  const p = useSharedValue(Math.min(1, count / goal));
  useEffect(() => {
    p.set(withSpring(Math.min(1, count / goal), spring.smooth));
  }, [count, goal, p]);
  const fill = useAnimatedStyle(() => ({ width: p.value * w }));
  const state = funded ? 'Funded ✓ going into production' : `${goal - count} more to make it`;
  return (
    <View style={{ gap: 6 }} accessible accessibilityRole="progressbar" accessibilityLabel={`${count} of ${goal} pre-orders, ${state}`} accessibilityValue={{ min: 0, max: goal, now: Math.min(count, goal) }}>
      <View onLayout={(e) => setW(e.nativeEvent.layout.width)} style={{ height: 10, borderRadius: 5, backgroundColor: color.line, overflow: 'hidden' }}>
        <Animated.View style={[{ height: 10, borderRadius: 5, backgroundColor: funded ? FUNDED_GREEN : color.oxblood }, fill]} />
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8 }}>
        <Text size={13}>
          {count} of {goal} pre-orders
        </Text>
        <Text size={13} color={funded ? FUNDED_GREEN : color.sub} style={{ flexShrink: 1 }} align="right">
          {state}
        </Text>
      </View>
    </View>
  );
}
