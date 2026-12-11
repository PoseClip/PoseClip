import React from 'react';
import { View, StyleProp, ViewStyle } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

/** The final Angle-Clip mark (design/LogoAngleClip.dc.html). */
export function AngleClipMark({ size = 20, ink = color.ink, arc = color.oxblood, weight = 8, arcWeight }: { size?: number; ink?: string; arc?: string; weight?: number; arcWeight?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 96 96" aria-hidden>
      <Path d="M80 74 H22 L59.28 29.57 A7 7 0 0 1 70.01 38.57 L49.44 63.08" fill="none" stroke={ink} strokeWidth={weight} strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M44 74 A22 22 0 0 0 36.14 57.15" fill="none" stroke={arc} strokeWidth={arcWeight ?? Math.max(4, weight - 3)} strokeLinecap="round" />
    </Svg>
  );
}

export interface WordmarkProps {
  /** header: 20 pt mark + 11 pt tracked word. headerText: the word alone (access, consent and privacy screens). masthead: 38 pt mark + 34 pt word (feed). */
  variant?: 'header' | 'headerText' | 'masthead' | 'welcome';
  onDark?: boolean;
  style?: StyleProp<ViewStyle>;
}

/** POSECLIP wordmark with the Angle-Clip mark, as the design draws it in headers and mastheads. */
export function Wordmark({ variant = 'header', onDark, style }: WordmarkProps) {
  const ink = onDark ? color.paper : color.ink;
  const arc = onDark ? color.ember : color.oxblood;
  if (variant === 'header' || variant === 'headerText') {
    return (
      <View accessibilityRole="header" accessibilityLabel="POSECLIP" style={[{ flexDirection: 'row', alignItems: 'center', gap: 6 }, style]}>
        {variant === 'header' ? <AngleClipMark size={20} ink={ink} arc={arc} weight={10} arcWeight={7} /> : null}
        <Text size={11} weight={500} letterSpacing={5} color={ink}>
          POSECLIP
        </Text>
      </View>
    );
  }
  const big = variant === 'masthead';
  return (
    <View accessibilityRole="header" accessibilityLabel="POSECLIP" style={[{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 }, style]}>
      <AngleClipMark size={big ? 38 : 44} ink={ink} arc={arc} weight={big ? 9 : 8} arcWeight={big ? 6 : 5} />
      <Text size={34} weight={500} letterSpacing={6} lineHeight={1} color={ink}>
        POSECLIP
      </Text>
    </View>
  );
}
