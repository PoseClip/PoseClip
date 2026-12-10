import { createStore } from '@/state';

/**
 * Your fit (design/FitProfile.dc.html): typed in once, kept locally.
 * Only height, usual size and fit preference are stored: nothing is estimated
 * from photos and weight is never asked for. Private, used for matching only.
 */
export const FIT_SIZES = ['XS', 'S', 'M', 'L', 'XL', '2X'] as const;
export const FIT_PREFERENCES = ['Close', 'Relaxed', 'Oversized'] as const;
export const HEIGHT_MIN_IN = 58;
export const HEIGHT_MAX_IN = 76;

export type FitSize = (typeof FIT_SIZES)[number];
export type FitPreference = (typeof FIT_PREFERENCES)[number];

export interface FitState {
  /** Height in whole inches (58–76). */
  heightIn: number;
  size: FitSize;
  fit: FitPreference;
}

export const fitStore = createStore<FitState>({ heightIn: 66, size: 'S', fit: 'Relaxed' });
export const useFit = fitStore.use;

export const fitActions = {
  setHeight(heightIn: number) {
    fitStore.set({ heightIn: Math.min(HEIGHT_MAX_IN, Math.max(HEIGHT_MIN_IN, Math.round(heightIn))) });
  },
  setSize(size: FitSize) {
    fitStore.set({ size });
  },
  setFit(fit: FitPreference) {
    fitStore.set({ fit });
  },
};

/** 66 → "5′6″" (the design's prime marks). */
export const formatHeight = (heightIn: number) => `${Math.floor(heightIn / 12)}′${heightIn % 12}″`;

/** 66 → "168 cm". */
export const formatHeightCm = (heightIn: number) => `${Math.round(heightIn * 2.54)} cm`;

/** "5′6″ · S · Relaxed", the title meta on Fit Twins. */
export const fitSummary = (s: FitState) => `${formatHeight(s.heightIn)} · ${s.size} · ${s.fit}`;
