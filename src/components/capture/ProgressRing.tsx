import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import Svg, { Circle, Text as SvgText } from 'react-native-svg';
import { color, font } from '@/theme/tokens';

export interface ProgressRingProps {
  /** 0–1 of the ring filled (hold or recording). */
  progress: number;
  /** Center caption: "Auto", "Hold", "2s", "✓". */
  text: string;
  /** Stroke of the filled arc. White while holding, oxblood while recording. */
  stroke?: string;
  size?: number;
  style?: StyleProp<ViewStyle>;
}

/** The 80 pt countdown ring at the bottom right of the viewfinder (design/Capture.dc.html). */
export function ProgressRing({ progress, text, stroke = color.paper, size = 80, style }: ProgressRingProps) {
  const r = (34 / 80) * size;
  const c = 2 * Math.PI * r;
  const p = Math.max(0, Math.min(1, progress));
  const cx = size / 2;
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={style} accessible={false} importantForAccessibility="no">
      <Circle cx={cx} cy={cx} r={r} stroke="rgba(255,255,255,.35)" strokeWidth={4} fill="none" />
      <Circle cx={cx} cy={cx} r={r} stroke={stroke} strokeWidth={4} fill="none" strokeLinecap="round" strokeDasharray={`${(c * p).toFixed(1)} ${c.toFixed(1)}`} transform={`rotate(-90 ${cx} ${cx})`} />
      <SvgText x={cx} y={cx + 5} textAnchor="middle" fontSize={13} fill={color.paper} fontFamily={font.regular}>
        {text}
      </SvgText>
    </Svg>
  );
}
