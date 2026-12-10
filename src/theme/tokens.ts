/**
 * POSECLIP design tokens.
 * Source of truth: docs/tokens.json and docs/DESIGN_TOKENS.md.
 * When a screen's design file uses a different value, the screen file wins.
 */

export const color = {
  ink: '#1A1A1A',
  oxblood: '#8E2A22',
  paper: '#FFFFFF',
  sub: '#5F5F5B',
  body: '#3A3A37',
  line: '#E6E6E3',
  lineStrong: '#D0D0CC',
  surface: '#F2F1EE',
  field: '#F2F2EF',
  sand: '#E4DDCD',
  stone: '#CBCBC7',
  muted: '#8F8F8A',
  success: '#2E7D4F',
  warning: '#D4512A',
  darkSurface: '#111111',
  placeholder: '#6B6B66',
  /** Dark-screen extras used across the design files. */
  darkLine: '#262624',
  darkStage: '#2B2A28',
  darkText: '#A8A8A2',
  darkOutline: '#5A5A55',
  darkMuted: '#9A9A94',
  /** Oxblood on dark backgrounds (active angle, links on black). */
  ember: '#E8957A',
  /** Skin tone of the placeholder figure. */
  figureSkin: '#5A3B2B',
  figureCloth: '#F6F4EE',
  figureShoe: '#161616',
} as const;

export type ColorToken = keyof typeof color;

export const radius = {
  pill: 27,
  button: 26,
  card: 14,
  tile: 16,
  chip: 17,
  field: 22,
  small: 6,
  sheet: 24,
} as const;

export const space = {
  /** Side margin on every screen. */
  side: 16,
  xs: 2,
  s: 4,
  sm: 6,
  m: 8,
  ml: 10,
  l: 12,
  xl: 14,
  xxl: 16,
  xxxl: 18,
  section: 24,
} as const;

export const safeArea = {
  /** Fallbacks only. Always read live insets with useSafeAreaInsets(). */
  top: 59,
  bottom: 34,
  screen: { width: 390, height: 844 },
} as const;

export const tabBar = {
  /** 84 pt including the 34 pt home-indicator inset. */
  height: 84,
  itemHeight: 48,
  /**
   * The design's rgba(17,17,17,.96) composited over its dark photos. Opaque here so
   * light list rows and thumbnails scrolling underneath never show through the bar.
   */
  background: '#111111',
} as const;

export const hit = {
  /** Every tappable element has at least a 44 × 44 pt hit area. */
  min: 44,
} as const;

export const font = {
  family: 'Jost',
  /** expo-font names from @expo-google-fonts/jost. */
  light: 'Jost_300Light',
  regular: 'Jost_400Regular',
  medium: 'Jost_500Medium',
  semibold: 'Jost_600SemiBold',
  /** Text is never smaller than 11 pt. */
  minimumPt: 11,
  sizes: [11, 12, 13, 14, 15, 16, 17, 18, 20, 22, 24, 26, 30, 32, 34, 40] as const,
} as const;

export type FontWeight = 300 | 400 | 500 | 600;

export const fontFamilyFor = (weight: FontWeight): string => {
  switch (weight) {
    case 300:
      return font.light;
    case 500:
      return font.medium;
    case 600:
      return font.semibold;
    default:
      return font.regular;
  }
};

/** Motion durations in ms. Curves live in src/motion/springs.ts. */
export const motion = {
  snappy: 380,
  smooth: 610,
  bouncy: 760,
  pressScale: 0.97,
  tabPressScale: 0.9,
  riseDistance: 14,
  staggerMs: 45,
  staggerStartMs: 40,
  scrimFadeMs: 380,
} as const;

export const tokens = { color, radius, space, safeArea, tabBar, hit, font, motion } as const;
export default tokens;
