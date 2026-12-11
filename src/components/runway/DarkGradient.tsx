import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

export interface GradientStop {
  /** 0–1 along the gradient. */
  offset: number;
  color: string;
  opacity?: number;
}

export interface GradientFillProps {
  stops: GradientStop[];
  /** CSS-style angle in degrees: 180 = top to bottom (default), 170 = slightly diagonal. */
  angle?: number;
  style?: StyleProp<ViewStyle>;
}

/**
 * A CSS `linear-gradient` drawn with react-native-svg (the project has no gradient
 * library). Fills its own box; position it absolutely behind the content.
 */
export function GradientFill({ stops, angle = 180, style }: GradientFillProps) {
  // Convert a CSS angle (0 = up, clockwise) to a unit vector through the box center.
  const rad = ((angle - 90) * Math.PI) / 180;
  const dx = Math.cos(rad) / 2;
  const dy = Math.sin(rad) / 2;
  const id = `g${Math.round(angle)}-${stops.map((s) => s.color.replace(/[^a-z0-9]/gi, '')).join('')}`;
  return (
    <View pointerEvents="none" accessible={false} style={[{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }, style]}>
      <Svg width="100%" height="100%">
        <Defs>
          <LinearGradient id={id} x1={0.5 - dx} y1={0.5 - dy} x2={0.5 + dx} y2={0.5 + dy}>
            {stops.map((s, i) => (
              <Stop key={i} offset={s.offset} stopColor={s.color} stopOpacity={s.opacity ?? 1} />
            ))}
          </LinearGradient>
        </Defs>
        <Rect x="0" y="0" width="100%" height="100%" fill={`url(#${id})`} />
      </Svg>
    </View>
  );
}
