import React from 'react';
import Svg, { Path } from 'react-native-svg';
import { color } from '@/theme/tokens';

/**
 * The 48-unit Face ID glyph the security designs draw (corner brackets, eyes, nose, smile).
 * Decorative: label the surrounding control, not this.
 */
export function FaceIdGlyph({ size = 72, color: c = color.ink, strokeWidth = 2.2 }: { size?: number; color?: string; strokeWidth?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48" accessible={false} importantForAccessibility="no">
      <Path d="M4 14V8a4 4 0 014-4h6 M34 4h6a4 4 0 014 4v6 M44 34v6a4 4 0 01-4 4h-6 M14 44H8a4 4 0 01-4-4v-6 M17 18v4 M31 18v4 M24 18v9h-2 M17 33q7 5 14 0" fill="none" stroke={c} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}
