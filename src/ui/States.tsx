import React, { useEffect } from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withRepeat, withTiming, Easing, ReduceMotion } from 'react-native-reanimated';
import { Href } from 'expo-router';
import { Button } from './Button';
import { Text, Display } from '@/theme/Text';
import { color } from '@/theme/tokens';

/** Gray shape where content will be, shimmering until it loads (design/AppStates). */
export function Skeleton({ width, height, radius = 6, style, dark }: { width?: number | `${number}%`; height: number; radius?: number; style?: StyleProp<ViewStyle>; dark?: boolean }) {
  const reduce = useReducedMotion();
  const o = useSharedValue(0.55);
  useEffect(() => {
    if (reduce) {
      o.set(0.7);
      return;
    }
    o.set(withRepeat(withTiming(1, { duration: 900, easing: Easing.inOut(Easing.quad), reduceMotion: ReduceMotion.System }), -1, true));
  }, [o, reduce]);
  const a = useAnimatedStyle(() => ({ opacity: o.value }));
  return <Animated.View accessibilityLabel="Loading" style={[{ width: width ?? '100%', height, borderRadius: radius, backgroundColor: dark ? '#2B2A28' : color.line }, a, style]} />;
}

export interface EmptyStateProps {
  /** A single glyph drawn large above the title (◎ ◻ ▭ ? ↻ ♡). */
  glyph?: string;
  title: string;
  body: string;
  actionLabel?: string;
  actionHref?: Href;
  onAction?: () => void;
  secondaryLabel?: string;
  onSecondary?: () => void;
  style?: StyleProp<ViewStyle>;
}

/**
 * The empty/error pattern from the App states board: glyph, 26 pt light title,
 * one line of plain explanation and one action. Use anywhere a list can be empty.
 */
export function EmptyState({ glyph, title, body, actionLabel, actionHref, onAction, secondaryLabel, onSecondary, style }: EmptyStateProps) {
  return (
    <View style={[{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32, gap: 10 }, style]}>
      {glyph ? (
        <Text size={40} weight={300} color={color.ink} accessible={false}>
          {glyph}
        </Text>
      ) : null}
      <Display size={26} align="center" accessibilityRole="header">
        {title}
      </Display>
      <Text size={14} color={color.body} align="center" lineHeight={1.45}>
        {body}
      </Text>
      {actionLabel ? <Button title={actionLabel} href={actionHref} onPress={onAction} size="m" fullWidth={false} style={{ marginTop: 10, paddingHorizontal: 24 }} /> : null}
      {secondaryLabel ? <Button title={secondaryLabel} variant="text" onPress={onSecondary} fullWidth={false} /> : null}
    </View>
  );
}

/** "Couldn't load": a request failed but the phone is online. Keep what loaded, explain, offer a retry. */
export function ErrorState({ what = 'the feed', onRetry, style }: { what?: string; onRetry?: () => void; style?: StyleProp<ViewStyle> }) {
  return (
    <EmptyState
      glyph="↻"
      title={`Couldn’t load ${what}`}
      body="Something went wrong on our side. Your saved looks are safe."
      actionLabel="Try again"
      onAction={onRetry}
      secondaryLabel="Still not working? Check status"
      style={style}
    />
  );
}

/** Inline refresh failure banner: "Couldn't refresh. Showing earlier looks. Retry". */
export function RefreshFailed({ onRetry }: { onRetry?: () => void }) {
  return (
    <View accessibilityLiveRegion="polite" style={{ marginHorizontal: 16, padding: 12, backgroundColor: color.surface, borderRadius: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
      <Text size={13} color={color.body} style={{ flex: 1 }}>
        Couldn’t refresh. Showing earlier looks.
      </Text>
      <Button title="Retry" variant="outline" size="s" fullWidth={false} onPress={onRetry} />
    </View>
  );
}
