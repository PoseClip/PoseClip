import type { FilterName, LookPalette } from './model';

/**
 * The Adjust tool on a stage made of flat colors. The design uses CSS
 * `filter:`; there is no native filter here, so the same W3C color matrices
 * (grayscale, sepia, saturate, hue-rotate, brightness, contrast) are applied
 * to each color of the palette instead. Good enough for a preview; a real
 * player applies the same values to the video.
 */

type RGB = [number, number, number];

const hexToRgb = (hex: string): RGB => {
  const h = hex.replace('#', '');
  const n = parseInt(
    h.length === 3
      ? h
          .split('')
          .map((c) => c + c)
          .join('')
      : h,
    16,
  );
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const rgbToHex = ([r, g, b]: RGB) =>
  `#${[r, g, b]
    .map((v) =>
      Math.round(clamp01(v) * 255)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')
    .toUpperCase()}`;

type Matrix = [number, number, number, number, number, number, number, number, number];
const apply = ([r, g, b]: RGB, m: Matrix): RGB => [m[0] * r + m[1] * g + m[2] * b, m[3] * r + m[4] * g + m[5] * b, m[6] * r + m[7] * g + m[8] * b];

const grayscale = (a: number): Matrix => {
  const k = 1 - a;
  return [0.2126 + 0.7874 * k, 0.7152 - 0.7152 * k, 0.0722 - 0.0722 * k, 0.2126 - 0.2126 * k, 0.7152 + 0.2848 * k, 0.0722 - 0.0722 * k, 0.2126 - 0.2126 * k, 0.7152 - 0.7152 * k, 0.0722 + 0.9278 * k];
};
const sepia = (a: number): Matrix => {
  const k = 1 - a;
  return [0.393 + 0.607 * k, 0.769 - 0.769 * k, 0.189 - 0.189 * k, 0.349 - 0.349 * k, 0.686 + 0.314 * k, 0.168 - 0.168 * k, 0.272 - 0.272 * k, 0.534 - 0.534 * k, 0.131 + 0.869 * k];
};
const saturate = (s: number): Matrix => [
  0.213 + 0.787 * s,
  0.715 - 0.715 * s,
  0.072 - 0.072 * s,
  0.213 - 0.213 * s,
  0.715 + 0.285 * s,
  0.072 - 0.072 * s,
  0.213 - 0.213 * s,
  0.715 - 0.715 * s,
  0.072 + 0.928 * s,
];
const hueRotate = (deg: number): Matrix => {
  const c = Math.cos((deg * Math.PI) / 180);
  const s = Math.sin((deg * Math.PI) / 180);
  return [
    0.213 + c * 0.787 - s * 0.213,
    0.715 - c * 0.715 - s * 0.715,
    0.072 - c * 0.072 + s * 0.928,
    0.213 - c * 0.213 + s * 0.143,
    0.715 + c * 0.285 + s * 0.14,
    0.072 - c * 0.072 - s * 0.283,
    0.213 - c * 0.213 - s * 0.787,
    0.715 - c * 0.715 + s * 0.715,
    0.072 + c * 0.928 + s * 0.072,
  ];
};
const brightness =
  (k: number) =>
  (rgb: RGB): RGB => [rgb[0] * k, rgb[1] * k, rgb[2] * k];
const contrast =
  (k: number) =>
  (rgb: RGB): RGB =>
    rgb.map((v) => (v - 0.5) * k + 0.5) as RGB;

type Step = (rgb: RGB) => RGB;
const mat =
  (m: Matrix): Step =>
  (rgb) =>
    apply(rgb, m);

/** The design's presets: Warm sepia(.25) saturate(1.2); Cool hue-rotate(-12deg) saturate(.9); Mono grayscale(1); Film contrast(1.1) sepia(.15) saturate(.85). */
const PRESETS: Record<FilterName, Step[]> = {
  Natural: [],
  Warm: [mat(sepia(0.25)), mat(saturate(1.2))],
  Cool: [mat(hueRotate(-12)), mat(saturate(0.9))],
  Mono: [mat(grayscale(1))],
  Film: [contrast(1.1), mat(sepia(0.15)), mat(saturate(0.85))],
};

export interface Adjustments {
  filter: FilterName;
  /** −50 … +50, in steps of 10. */
  bri: number;
  con: number;
  warm: number;
}

/** One color through the filter chain: preset, then brightness, contrast and warmth (sepia, positive values only, as designed). */
export function filterColor(hex: string, a: Adjustments): string {
  const steps: Step[] = [...PRESETS[a.filter], brightness(1 + a.bri / 100), contrast(1 + a.con / 100)];
  if (a.warm > 0) steps.push(mat(sepia(a.warm / 100)));
  return rgbToHex(steps.reduce((rgb, step) => step(rgb), hexToRgb(hex)));
}

export function filterPalette(palette: LookPalette, a: Adjustments): LookPalette {
  const out = { ...palette };
  (Object.keys(out) as (keyof LookPalette)[]).forEach((k) => {
    out[k] = filterColor(palette[k], a);
  });
  return out;
}

/** True when nothing changes the picture, so the palette can be reused as is. */
export const isNeutral = (a: Adjustments) => a.filter === 'Natural' && a.bri === 0 && a.con === 0 && a.warm <= 0;
