import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Press } from './Press';
import { Icon } from './Icon';
import { Wordmark } from './Wordmark';
import { Label, Display, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface HeaderProps {
  /** 'back' (chevron) or 'close' (×). Omit for none. */
  leading?: 'back' | 'close' | 'none';
  /** Where back goes when the design names a screen. Defaults to router.back(). */
  backHref?: Href;
  /** Accessibility label for the leading button when the design names one ("Back to settings"). */
  backLabel?: string;
  /** Center: the wordmark (default), a tracked label, or custom. */
  /** wordmark = mark + word; wordmarkText = the word alone, as the access and consent designs draw it. */
  center?: 'wordmark' | 'wordmarkText' | string | React.ReactNode;
  /** Right-side 44 pt slot. */
  right?: React.ReactNode;
  onDark?: boolean;
  style?: StyleProp<ViewStyle>;
  /** Side padding; the design uses 4 pt so the 44 pt buttons line up with 16 pt content. */
  sidePadding?: number;
}

/**
 * Screen header: starts at the top safe-area inset (never hard-coded 59),
 * 44 pt back/close button, centered wordmark or step label, 44 pt right slot.
 */
export function Header({ leading = 'back', backHref, backLabel, center = 'wordmark', right, onDark, style, sidePadding = 4 }: HeaderProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const fg = onDark ? color.paper : color.ink;
  const goBack = () => {
    if (backHref) router.navigate(backHref);
    else if (router.canGoBack()) router.back();
    else router.replace('/Main');
  };
  return (
    <View style={[{ paddingTop: insets.top, paddingHorizontal: sidePadding, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: insets.top + 44 }, style]}>
      {leading === 'none' ? (
        <View style={{ width: 44 }} />
      ) : (
        <Press accessibilityLabel={backLabel ?? (leading === 'close' ? 'Close' : 'Back')} onPress={goBack} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name={leading === 'close' ? 'close' : 'back'} size={20} color={fg} strokeWidth={1.5} />
        </Press>
      )}
      <View style={{ flex: 1, alignItems: 'center' }}>
        {center === 'wordmark' || center === 'wordmarkText' ? (
          <Wordmark variant={center === 'wordmark' ? 'header' : 'headerText'} onDark={onDark} />
        ) : typeof center === 'string' ? (
          <Label letterSpacing={1.5} color={onDark ? color.darkText : color.sub}>
            {center}
          </Label>
        ) : (
          center
        )}
      </View>
      <View style={{ minWidth: 44, height: 44, alignItems: 'flex-end', justifyContent: 'center' }}>{right}</View>
    </View>
  );
}

/** The 34 pt light title with an ink hairline below, as on Settings and most list screens. */
export function ScreenTitle({ title, right, subtitle, style, noLine, onDark }: { title: string; right?: React.ReactNode; subtitle?: string; style?: StyleProp<ViewStyle>; noLine?: boolean; onDark?: boolean }) {
  return (
    <View style={[{ paddingTop: 4, paddingBottom: 12, paddingHorizontal: 16, borderBottomWidth: noLine ? 0 : 1, borderBottomColor: onDark ? color.darkLine : color.ink, gap: 6 }, style]}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
        <Display accessibilityRole="header" color={onDark ? color.paper : color.ink} style={{ flexShrink: 1 }}>
          {title}
        </Display>
        {right}
      </View>
      {subtitle ? (
        <Text size={14} color={onDark ? color.darkText : color.body}>
          {subtitle}
        </Text>
      ) : null}
    </View>
  );
}
