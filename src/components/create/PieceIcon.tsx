import React from 'react';
import Svg, { Path } from 'react-native-svg';
import { color } from '@/theme/tokens';

/** Garment outlines traced from design/Tag.dc.html (64 × 48 grid). */
export const PIECE_ICON: Record<string, string> = {
  Jacket: 'M22 8 L32 13 L42 8 L54 16 L50 40 L43 38 L43 44 L21 44 L21 38 L14 40 L10 16 Z M32 13 L32 44',
  Top: 'M24 6 L28 6 Q32 12 36 6 L40 6 L40 14 Q44 18 44 24 L44 44 L20 44 L20 24 Q20 18 24 14 Z',
  Trousers: 'M20 6 H44 L48 44 H38 L32 18 L26 44 H16 Z',
  Shoes: 'M6 34 Q6 22 20 22 H34 Q42 22 48 28 L58 32 V38 H6 Z M20 26 H34',
};

/** Falls back to a hanger-less tag outline for categories the design didn't draw. */
const FALLBACK = 'M14 10 H40 L54 24 L30 44 L10 24 Z M20 18 h.5';

export function PieceIcon({ category, width = 72, height = 54, color: c = color.ink }: { category: string; width?: number; height?: number; color?: string }) {
  return (
    <Svg width={width} height={height} viewBox="0 0 64 48" accessible={false} importantForAccessibility="no">
      <Path d={PIECE_ICON[category] ?? FALLBACK} fill="none" stroke={c} strokeWidth={1.2} strokeLinejoin="round" />
    </Svg>
  );
}
