import React from 'react';
import Svg, { Path } from 'react-native-svg';
import { color } from '@/theme/tokens';

export const ANGLES = ['Front', 'Walk', 'Sit', '3/4', 'Back', 'Detail'] as const;
export type AngleName = (typeof ANGLES)[number];

function arc(i: number, r = 9, cx = 12, cy = 12) {
  const start = ((-90 + i * 60 + 6) * Math.PI) / 180;
  const end = ((-90 + i * 60 + 54) * Math.PI) / 180;
  const f = (v: number) => v.toFixed(2);
  return `M${f(cx + r * Math.cos(start))} ${f(cy + r * Math.sin(start))} A${r} ${r} 0 0 1 ${f(cx + r * Math.cos(end))} ${f(cy + r * Math.sin(end))}`;
}

export interface AngleRingProps {
  /** Index 0–5 of the active angle, or null for none. */
  active?: number | null;
  /** Indices already captured (drawn solid). Others are drawn faint. */
  done?: number[];
  size?: number;
  onDark?: boolean;
  strokeWidth?: number;
}

/**
 * The six-angle mark (design/AngleMark.dc.html): six arcs, the active one in
 * oxblood (ember on dark), captured ones solid, the rest faint.
 */
export function AngleRing({ active = null, done, size = 20, onDark, strokeWidth = 2.8 }: AngleRingProps) {
  const base = onDark ? 'rgba(255,255,255,.85)' : color.ink;
  const faint = onDark ? 'rgba(255,255,255,.45)' : 'rgba(26,26,26,.3)';
  const hot = onDark ? color.ember : color.oxblood;
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" accessible={false} importantForAccessibility="no">
      {ANGLES.map((_, i) => {
        const isActive = active === i;
        const isDone = done ? done.includes(i) : true;
        return <Path key={i} d={arc(i)} fill="none" stroke={isActive ? hot : isDone ? base : faint} strokeWidth={strokeWidth} strokeLinecap="round" />;
      })}
    </Svg>
  );
}
