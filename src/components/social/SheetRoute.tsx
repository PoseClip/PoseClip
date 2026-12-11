import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Pressable, View } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { SheetCloseContext } from '@/ui';
import { color, radius } from '@/theme/tokens';
import { spring, timing } from '@/motion/springs';

export interface SheetRouteProps {
  title: string;
  /** The screen the design draws under the scrim; where close() goes when there is nothing to go back to. */
  under: Href;
  children: React.ReactNode;
  /** Keep the route (scrim) but drop the panel, e.g. to show a toast after "Unfollow". */
  panelVisible?: boolean;
  /** Rendered over the scrim, under the panel (toasts). */
  overlay?: React.ReactNode;
  /** Scrim tap: defaults to closing the route. */
  onScrimPress?: () => void;
  scrimLabel?: string;
}

/**
 * A transparent-modal sheet route whose panel can leave while the route stays:
 * the kit's SheetScreen always pops the route with its panel, but Unfollow's
 * design keeps the scrim and shows a toast with Undo after the sheet goes.
 * Same motion as the kit: scrim fades 380 ms, panel rises on the smooth spring.
 * The kit's useSheetClose() works inside it.
 */
export function SheetRoute({ title, under, children, panelVisible = true, overlay, onScrimPress, scrimLabel = 'Cancel' }: SheetRouteProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const reduce = useReducedMotion();
  const scrim = useSharedValue(reduce ? 1 : 0);
  const panel = useSharedValue(reduce ? 1 : 0);
  // Keep the panel mounted while it slides out (same pattern as the kit's Sheet).
  const [closing, setClosing] = useState(false);
  const [prevVisible, setPrevVisible] = useState(panelVisible);
  if (panelVisible !== prevVisible) {
    setPrevVisible(panelVisible);
    if (!panelVisible) setClosing(true);
  }
  const mounted = panelVisible || closing;
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const close = useCallback(() => {
    scrim.set(withTiming(0, timing.scrim));
    panel.set(withTiming(0, timing.scrim));
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => (router.canGoBack() ? router.back() : router.replace(under)), 220);
  }, [panel, router, scrim, under]);

  useEffect(() => {
    scrim.set(reduce ? 1 : withTiming(1, timing.scrim));
  }, [reduce, scrim]);

  useEffect(() => {
    if (panelVisible) {
      panel.set(reduce ? 1 : withSpring(1, spring.smooth));
    } else if (closing) {
      panel.set(withTiming(0, timing.scrim));
      const t = setTimeout(() => setClosing(false), reduce ? 0 : timing.scrim.duration);
      return () => clearTimeout(t);
    }
  }, [closing, panel, panelVisible, reduce]);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const scrimStyle = useAnimatedStyle(() => ({ opacity: scrim.get() }));
  const panelStyle = useAnimatedStyle(() => ({ opacity: panel.get() < 0.02 ? 0 : 1, transform: [{ translateY: (1 - panel.get()) * 600 }] }));

  return (
    <SheetCloseContext.Provider value={close}>
      <View style={{ flex: 1, justifyContent: 'flex-end' }}>
        <Animated.View style={[{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, backgroundColor: 'rgba(17,17,17,0.5)' }, scrimStyle]}>
          <Pressable accessibilityRole="button" accessibilityLabel={scrimLabel} onPress={onScrimPress ?? close} style={{ flex: 1 }} />
        </Animated.View>
        {overlay}
        {mounted ? (
          <Animated.View
            accessibilityViewIsModal
            accessibilityLabel={title}
            style={[
              { backgroundColor: color.paper, borderTopLeftRadius: radius.sheet, borderTopRightRadius: radius.sheet, paddingTop: 10, paddingHorizontal: 20, paddingBottom: Math.max(insets.bottom, 28) + 6, maxHeight: '90%' },
              panelStyle,
            ]}
          >
            <View accessible={false} style={{ alignSelf: 'center', width: 40, height: 4, borderRadius: 2, backgroundColor: color.lineStrong, marginBottom: 10 }} />
            {children}
          </Animated.View>
        ) : null}
      </View>
    </SheetCloseContext.Provider>
  );
}
