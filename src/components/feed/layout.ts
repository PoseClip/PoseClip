import { useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTabBarHeight } from '@/ui';
import { safeArea, tabBar } from '@/theme/tokens';

/** The stage the design positions hotspots in: 390 wide × 414 tall (top 194, bottom 236 on an 844 pt screen). */
export const STAGE = { width: 390, height: 414, top: 194, bottom: 236 } as const;

/**
 * Converts the design's fixed offsets (drawn on a 390 × 844 phone with a 59 pt
 * top inset, 34 pt bottom inset and 84 pt tab bar) to this phone's live insets.
 */
export function useFeedLayout() {
  const insets = useSafeAreaInsets();
  const tabH = useTabBarHeight();
  const { width, height } = useWindowDimensions();
  return {
    insets,
    tabH,
    width,
    height,
    /** A design `top: Npx` under the status bar → this phone's inset. */
    fromTop: (px: number) => insets.top + (px - safeArea.top),
    /** A design `bottom: Npx` above the tab bar → this phone's tab bar height. */
    fromBottom: (px: number) => tabH + (px - tabBar.height),
    /**
     * The hero stage's height: the design's `inset: 194px 0 236px 0` measured on the
     * whole screen (844 − 194 − 236 = 414 on a 390 × 844 phone). Pair it with
     * `top: fromTop(194)` so the figure keeps the design's size whatever the insets.
     */
    stageHeight: Math.max(1, height - STAGE.top - STAGE.bottom),
    /** The design hides "Also inside" on containers 780 pt or shorter. */
    compact: height <= 780,
  };
}
