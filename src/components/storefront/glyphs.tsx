import React from 'react';
import Svg, { Path } from 'react-native-svg';
import { color } from '@/theme/tokens';

/** Shoe outlines traced from design/Storefront.dc.html (64 × 48 grid). */
export const SHOE = {
  loafer: 'M6 34 Q6 22 20 22 H34 Q42 22 48 28 L58 32 V38 H6 Z M20 26 H34',
  slingback: 'M8 34 L20 22 Q30 18 40 26 L56 32 V38 H8 Z M14 30 L24 38',
  penny: 'M6 34 Q6 22 20 22 H34 Q42 22 48 28 L58 32 V38 H6 Z M22 28 H34',
  ankleBoot: 'M16 6 H32 V24 Q40 26 48 30 L58 33 V40 H16 Z',
  balletFlat: 'M6 36 Q8 26 22 26 H40 Q52 26 58 34 V38 H6 Z',
  mule: 'M6 38 H58 V34 Q50 26 36 24 L24 24 Q12 26 10 34 Z',
} as const;

export interface ShoeGlyphProps {
  d: string;
  width: number;
  height: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  /** SVG dash pattern, e.g. "2 1.6" for the coming-soon outline. */
  dash?: string;
}

/** A piece outline on the design's 64 × 48 grid. Decorative: hidden from VoiceOver. */
export function ShoeGlyph({ d, width, height, fill = 'none', stroke = color.ink, strokeWidth = 1.2, dash }: ShoeGlyphProps) {
  return (
    <Svg width={width} height={height} viewBox="0 0 64 48" accessible={false} importantForAccessibility="no-hide-descendants">
      <Path d={d} fill={fill} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" strokeDasharray={dash} />
    </Svg>
  );
}

const FLAME = 'M12 2c.8 3.6 5 6 5 11a5 5 0 01-10 0c0-2.2 1.2-3.8 2.4-4.8-.1 2 .8 3.1 1.8 3.4.1-3-.9-6.3.8-9.6z';

/** The heat flame (filled, or outlined when `on` is false). */
export function Flame({ size = 11, on = true, strokeWidth = 2 }: { size?: number; on?: boolean; strokeWidth?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" accessible={false} importantForAccessibility="no-hide-descendants">
      <Path d={FLAME} fill={on ? color.warning : 'none'} stroke={color.warning} strokeWidth={strokeWidth} strokeLinejoin="round" />
    </Svg>
  );
}
