import React, { useEffect } from "react";
import { View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { Press } from "@/ui";
import { Text } from "@/theme/Text";
import { color } from "@/theme/tokens";
import { spring } from "@/motion";

/** FitScore's 8 pt meter: ink fill over the hairline track, easing to the new score on the smooth spring. */
export function ScoreBar({
  score,
  max = 100,
}: {
  score: number;
  max?: number;
}) {
  const reduce = useReducedMotion();
  const p = useSharedValue(score / max);
  useEffect(() => {
    p.set(reduce ? score / max : withSpring(score / max, spring.smooth));
  }, [score, max, p, reduce]);
  const fill = useAnimatedStyle(() => ({
    width: `${Math.max(0, Math.min(1, p.value)) * 100}%`,
  }));
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityLabel="Fit Score"
      accessibilityValue={{ min: 0, max, now: score }}
      style={{
        height: 8,
        borderRadius: 4,
        backgroundColor: color.line,
        overflow: "hidden",
      }}
    >
      <Animated.View
        style={[
          {
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            borderRadius: 4,
            backgroundColor: color.ink,
          },
          fill,
        ]}
      />
    </View>
  );
}

/** One row of the Fit Score table: tier name, return rate, score range. The current tier is marked ● on surface. */
export function TierRow({
  name,
  returns,
  range,
  selected,
  onPress,
}: {
  name: string;
  returns: string;
  range: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Press
      accessibilityRole="button"
      accessibilityLabel={`${name}: return rate ${returns}, score ${range}`}
      accessibilityState={{ selected }}
      pressScale={1}
      onPress={onPress}
      style={{
        minHeight: 52,
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 10,
        borderBottomWidth: 1,
        borderBottomColor: color.line,
        backgroundColor: selected ? color.surface : "transparent",
      }}
    >
      <Text size={14} style={{ flex: 1 }}>
        {(selected ? "● " : "") + name}
      </Text>
      <Text size={13} color={color.sub} style={{ width: 80 }}>
        {returns}
      </Text>
      <Text size={14} weight={500} align="right" style={{ width: 60 }}>
        {range}
      </Text>
    </Press>
  );
}
