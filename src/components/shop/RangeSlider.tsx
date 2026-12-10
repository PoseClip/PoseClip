import React, { useMemo, useState } from 'react';
import { AccessibilityActionEvent, PanResponder, StyleProp, View, ViewStyle } from 'react-native';
import { color } from '@/theme/tokens';

export interface RangeSliderProps {
  min: number;
  max: number;
  step?: number;
  value: number;
  onChange: (value: number) => void;
  accessibilityLabel: string;
  /** Spoken value, e.g. "88 cm". Defaults to the number. */
  accessibilityValueText?: string;
  style?: StyleProp<ViewStyle>;
}

const KNOB = 28;

/**
 * A 44 pt-tall single-value slider (the design's <input type=range>): ink
 * track and knob, drag or tap anywhere on the track; VoiceOver adjusts it
 * with swipe up/down. No extra dependency.
 */
export function RangeSlider({ min, max, step = 1, value, onChange, accessibilityLabel, accessibilityValueText, style }: RangeSliderProps) {
  const [width, setWidth] = useState(0);

  const pan = useMemo(() => {
    const clamp = (v: number) => Math.min(max, Math.max(min, Math.round((v - min) / step) * step + min));
    const fromX = (x: number) => {
      const w = width - KNOB;
      if (w <= 0) return min;
      const t = Math.min(1, Math.max(0, (x - KNOB / 2) / w));
      return clamp(min + t * (max - min));
    };
    return PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: (e) => onChange(fromX(e.nativeEvent.locationX)),
      onPanResponderMove: (e) => onChange(fromX(e.nativeEvent.locationX)),
    });
  }, [min, max, step, width, onChange]);

  const t = max > min ? (value - min) / (max - min) : 0;
  const x = Math.max(0, (width - KNOB) * t);
  const onAction = (e: AccessibilityActionEvent) => {
    const next = e.nativeEvent.actionName === 'increment' ? value + step : e.nativeEvent.actionName === 'decrement' ? value - step : value;
    onChange(Math.min(max, Math.max(min, next)));
  };

  return (
    <View
      {...pan.panHandlers}
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{ min, max, now: value, text: accessibilityValueText ?? String(value) }}
      accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
      onAccessibilityAction={onAction}
      onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
      style={[{ height: 44, justifyContent: 'center' }, style]}
    >
      <View style={{ height: 4, borderRadius: 2, backgroundColor: color.lineStrong, marginHorizontal: KNOB / 2 }}>
        <View style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: x, backgroundColor: color.ink }} />
      </View>
      <View pointerEvents="none" style={{ position: 'absolute', left: x, width: KNOB, height: KNOB, borderRadius: KNOB / 2, backgroundColor: color.paper, borderWidth: 1, borderColor: color.ink, shadowColor: color.ink, shadowOpacity: 0.18, shadowRadius: 3, shadowOffset: { width: 0, height: 1 } }} />
    </View>
  );
}
