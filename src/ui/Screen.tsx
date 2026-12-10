import React from 'react';
import { ScrollView, ScrollViewProps, StyleProp, View, ViewStyle } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { color } from '@/theme/tokens';
import { useTabBarHeight } from './TabBar';

export interface ScreenProps {
  children: React.ReactNode;
  /** Dark screens (#111111 or custom) flip the status bar to light. */
  dark?: boolean;
  background?: string;
  style?: StyleProp<ViewStyle>;
}

/** Full-bleed screen container. Children handle their own insets (Header reads the top one). */
export function Screen({ children, dark, background, style }: ScreenProps) {
  return (
    <View style={[{ flex: 1, backgroundColor: background ?? (dark ? color.darkSurface : color.paper) }, style]}>
      <StatusBar style={dark ? 'light' : 'dark'} />
      {children}
    </View>
  );
}

export interface ScreenScrollProps extends ScrollViewProps {
  children: React.ReactNode;
  /** Pad the bottom so the last row clears the tab bar. */
  tabBar?: boolean;
  /** Pad the bottom so the last row clears a fixed bottom bar of this height. */
  bottomBar?: number;
  /** Use the keyboard-aware scroll view for forms. */
  form?: boolean;
}

/** Vertical scroller that keeps the last row out of the bottom 34 pt and clear of bars. */
export function ScreenScroll({ children, tabBar, bottomBar, form, contentContainerStyle, ...rest }: ScreenScrollProps) {
  const insets = useSafeAreaInsets();
  const tabH = useTabBarHeight();
  const pad = tabBar ? tabH + 12 : bottomBar ? bottomBar + 12 : Math.max(insets.bottom, 16) + 8;
  const Comp = form ? KeyboardAwareScrollView : ScrollView;
  return (
    <Comp
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      contentInsetAdjustmentBehavior="never"
      {...(form ? { bottomOffset: 24 } : {})}
      {...rest}
      contentContainerStyle={[{ paddingBottom: pad }, contentContainerStyle]}
    >
      {children}
    </Comp>
  );
}

/** Fixed bottom action bar (Continue, Post, Buy): hairline on top, padded above the home indicator. */
export function BottomBar({ children, style, onDark, line = true }: { children: React.ReactNode; style?: StyleProp<ViewStyle>; onDark?: boolean; line?: boolean }) {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={[
        {
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          paddingTop: 12,
          paddingHorizontal: 20,
          paddingBottom: Math.max(insets.bottom, 16),
          borderTopWidth: line ? 1 : 0,
          borderTopColor: onDark ? color.darkLine : color.line,
          backgroundColor: onDark ? color.darkSurface : color.paper,
          gap: 8,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

/** Spacer that equals the bottom inset (min 34), for columns pinned to the bottom. */
export function BottomInset({ min = 34 }: { min?: number }) {
  const insets = useSafeAreaInsets();
  return <View style={{ height: Math.max(insets.bottom, min) }} />;
}
