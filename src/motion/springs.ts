import { ReduceMotion, withSpring, withTiming, Easing, WithSpringConfig, WithTimingConfig } from 'react-native-reanimated';
import { motion } from '@/theme/tokens';

/**
 * The three house springs (docs/DESIGN_TOKENS.md, design/MotionSystem.dc.html).
 * Motion follows the shoot: things settle like fabric, never bounce like a game.
 * Every config honours the system Reduce Motion setting.
 */
export const spring = {
  /** Presses, toggles, chips and the tab bar. Fast, no overshoot you can see. */
  snappy: { duration: motion.snappy, dampingRatio: 0.9, reduceMotion: ReduceMotion.System } satisfies WithSpringConfig,
  /** Screens, sheets and rows rising in. The house default. */
  smooth: { duration: motion.smooth, dampingRatio: 0.95, reduceMotion: ReduceMotion.System } satisfies WithSpringConfig,
  /** Switch knobs and the shoot button. One soft overshoot, like cloth settling. */
  bouncy: { duration: motion.bouncy, dampingRatio: 0.55, reduceMotion: ReduceMotion.System } satisfies WithSpringConfig,
} as const;

export type SpringName = keyof typeof spring;

export const timing = {
  /** Scrims and color changes. */
  scrim: { duration: motion.scrimFadeMs, easing: Easing.out(Easing.quad), reduceMotion: ReduceMotion.System } satisfies WithTimingConfig,
  color: { duration: 250, easing: Easing.inOut(Easing.quad), reduceMotion: ReduceMotion.System } satisfies WithTimingConfig,
} as const;

export const snappy = (to: number) => withSpring(to, spring.snappy);
export const smooth = (to: number) => withSpring(to, spring.smooth);
export const bouncy = (to: number) => withSpring(to, spring.bouncy);
export const fade = (to: number) => withTiming(to, timing.scrim);
