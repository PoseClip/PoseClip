import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Modal, Pressable, StyleProp, View, ViewStyle } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { runOnJS, useAnimatedStyle, useReducedMotion, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { color, radius } from '@/theme/tokens';
import { spring, timing } from '@/motion/springs';
import { Text } from '@/theme/Text';

export interface SheetProps {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
  /** Accessibility label for the dialog. */
  title: string;
  /** Show the drag handle. */
  handle?: boolean;
  /** Max height as a fraction of the screen. */
  maxHeight?: number;
  dark?: boolean;
  style?: StyleProp<ViewStyle>;
  /** Render inline over the current screen instead of in a Modal (for sheets inside a route). */
  inline?: boolean;
}

/**
 * Bottom sheet: scrim fades in 380 ms, panel slides up from 100% on the smooth
 * spring, 24 pt top radius, padded above the home indicator.
 * With Reduce Motion on it appears in place.
 */
export function Sheet({ visible, onClose, children, title, handle = true, maxHeight = 0.78, dark, style, inline }: SheetProps) {
  const insets = useSafeAreaInsets();
  const reduce = useReducedMotion();
  const p = useSharedValue(visible ? 1 : 0);
  // Keep the panel mounted while it animates out: "storing information from previous renders".
  const [closing, setClosing] = useState(false);
  const [prevVisible, setPrevVisible] = useState(visible);
  if (visible !== prevVisible) {
    setPrevVisible(visible);
    if (!visible) setClosing(true);
  }
  const mounted = visible || closing;
  const finishClose = useCallback(() => setClosing(false), []);

  useEffect(() => {
    if (visible) {
      p.set(reduce ? 1 : withSpring(1, spring.smooth));
    } else if (closing) {
      p.set(
        withTiming(0, timing.scrim, (done) => {
          if (done) runOnJS(finishClose)();
        }),
      );
    }
  }, [visible, closing, p, reduce, finishClose]);

  const scrim = useAnimatedStyle(() => ({ opacity: p.value }));
  const panel = useAnimatedStyle(() => ({ transform: [{ translateY: (1 - p.value) * 600 }] }));

  if (!mounted) return null;

  const body = (
    <View style={{ flex: 1, justifyContent: 'flex-end' }}>
      <Animated.View style={[{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, backgroundColor: 'rgba(26,26,26,0.45)' }, scrim]}>
        <Pressable accessibilityRole="button" accessibilityLabel="Close" onPress={onClose} style={{ flex: 1 }} />
      </Animated.View>
      <Animated.View
        accessibilityViewIsModal
        accessibilityLabel={title}
        style={[
          {
            backgroundColor: dark ? color.darkSurface : color.paper,
            borderTopLeftRadius: radius.sheet,
            borderTopRightRadius: radius.sheet,
            paddingTop: 10,
            paddingHorizontal: 16,
            paddingBottom: Math.max(insets.bottom, 28),
            maxHeight: `${Math.round(maxHeight * 100)}%`,
          },
          panel,
          style,
        ]}
      >
        {handle ? <View accessible={false} style={{ alignSelf: 'center', width: 36, height: 4, borderRadius: 2, backgroundColor: color.lineStrong, marginBottom: 12 }} /> : null}
        {children}
      </Animated.View>
    </View>
  );

  if (inline) return <View style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, zIndex: 60 }}>{body}</View>;
  return (
    <Modal visible transparent animationType="none" onRequestClose={onClose} statusBarTranslucent>
      {body}
    </Modal>
  );
}

/**
 * For screens that *are* sheets (Unfollow, Block, LookOptions, Report):
 * presented as a transparent modal route, dismissed with router.back().
 */
export function SheetScreen({ children, title, dark, maxHeight }: { children: React.ReactNode; title: string; dark?: boolean; maxHeight?: number }) {
  const router = useRouter();
  const [open, setOpen] = useState(true);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  const close = () => {
    if (timer.current) return;
    setOpen(false);
    timer.current = setTimeout(() => (router.canGoBack() ? router.back() : router.replace('/Main')), 220);
  };
  return (
    <View style={{ flex: 1 }}>
      <Sheet inline visible={open} onClose={close} title={title} dark={dark} maxHeight={maxHeight}>
        <SheetCloseContext.Provider value={close}>{children}</SheetCloseContext.Provider>
      </Sheet>
    </View>
  );
}

export const SheetCloseContext = React.createContext<() => void>(() => {});
export const useSheetClose = () => React.useContext(SheetCloseContext);

/** Sheet title row: 22 pt light title with optional right-side count. */
export function SheetTitle({ title, meta }: { title: string; meta?: string }) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
      <Text size={22} weight={300} accessibilityRole="header">
        {title}
      </Text>
      {meta ? (
        <Text size={12} color={color.sub}>
          {meta}
        </Text>
      ) : null}
    </View>
  );
}
