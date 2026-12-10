import React from 'react';
import { View } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { color } from '@/theme/tokens';

/**
 * The create flow's pinned footer: content fades up into white
 * (`linear-gradient(to bottom, rgba(255,255,255,0), #FFFFFF 22%)`) with the
 * primary button sitting above the home indicator. No hairline, unlike BottomBar.
 */
export function FadeFooter({ children, fadeStop = 0.22 }: { children: React.ReactNode; fadeStop?: number }) {
  const insets = useSafeAreaInsets();
  return (
    <View pointerEvents="box-none" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, paddingTop: 14, paddingHorizontal: 16, paddingBottom: Math.max(insets.bottom, 34), gap: 8 }}>
      <Svg pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }} width="100%" height="100%" accessible={false} importantForAccessibility="no">
        <Defs>
          <LinearGradient id="fadeFooter" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={color.paper} stopOpacity={0} />
            <Stop offset={String(fadeStop)} stopColor={color.paper} stopOpacity={1} />
            <Stop offset="1" stopColor={color.paper} stopOpacity={1} />
          </LinearGradient>
        </Defs>
        <Rect x="0" y="0" width="100%" height="100%" fill="url(#fadeFooter)" />
      </Svg>
      {children}
    </View>
  );
}

/** Height of the footer's content area so scrollers can pad past it. */
export const FADE_FOOTER_HEIGHT = 14 + 54;
