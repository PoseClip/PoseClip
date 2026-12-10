import React from 'react';
import Svg, { Path } from 'react-native-svg';
import { color } from '@/theme/tokens';

/**
 * A line glyph drawn from one of the design files' 24-unit SVG paths, so the
 * sheets show exactly the icon the design traced (the kit's Icon set does not
 * carry every one of them: archive, flag, block, Wi-Fi off, comment off…).
 */
export function Glyph({ d, size = 20, color: c = color.ink, strokeWidth = 1.4, fill = 'none' }: { d: string; size?: number; color?: string; strokeWidth?: number; /** Fill for the heart when liked. */ fill?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" accessible={false} importantForAccessibility="no">
      <Path d={d} fill={fill} stroke={c} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

/** Paths traced from design/LookOptions, Block, Comments and Offline. */
export const GLYPH = {
  link: 'M10 14a4 4 0 006 0l3-3a4 4 0 00-6-6l-1 1 M14 10a4 4 0 00-6 0l-3 3a4 4 0 006 6l1-1',
  share: 'M12 3v12 M7 8l5-5 5 5 M5 14v6h14v-6',
  save: 'M6 3h12v18l-6-4-6 4z',
  tag: 'M20 12l-8 8-9-9V3h8z',
  edit: 'M4 20h4L19 9l-4-4L4 16z',
  comment: 'M4 5h16v11H9l-5 4z',
  heat: 'M12 3c1 4 5 5 5 10a5 5 0 01-10 0c0-3 2-4 2-6 2 1 3 2 3 4',
  archive: 'M3 6h18v4H3z M5 10v10h14V10 M10 14h4',
  trash: 'M5 7h14 M9 7V4h6v3 M7 7l1 13h8l1-13',
  eyeOff: 'M3 3l18 18 M10.6 6.1A9 9 0 0121 12a12 12 0 01-2.5 3.4 M6 7a12 12 0 00-3 5s3 6 9 6a8 8 0 004-1',
  mute: 'M4 9h4l5-4v14l-5-4H4z M17 9l4 6 M21 9l-4 6',
  flag: 'M5 21V4h11l-2 4 2 4H5',
  block: 'M12 3a9 9 0 100 18 9 9 0 000-18z M5.6 5.6l12.8 12.8',
  commentOff: 'M4 5h16v11H9l-5 4z M4 4l16 16',
  bellOff: 'M6 16V11a6 6 0 0112 0v5l2 2H4z M3 3l18 18',
  check: 'M5 12l5 5 9-10',
  wifiOff: 'M2 8.5a15 15 0 0120 0 M5 12a10 10 0 0114 0 M8.5 15.5a5 5 0 017 0 M12 19h.01 M3 3l18 18',
  heart: 'M12 20s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.5-7 10-7 10z',
} as const;
