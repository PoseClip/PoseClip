import React from 'react';
import { Text as RNText, TextProps as RNTextProps, TextStyle, StyleSheet } from 'react-native';
import { color, font, fontFamilyFor, FontWeight } from './tokens';

export interface TextProps extends RNTextProps {
  /** Point size. Clamped to the 11 pt minimum. */
  size?: number;
  weight?: FontWeight;
  color?: string;
  /** Multiplier, like CSS line-height. Defaults to 1.3 (1 for display sizes ≥ 30). */
  lineHeight?: number;
  letterSpacing?: number;
  uppercase?: boolean;
  align?: TextStyle['textAlign'];
  children?: React.ReactNode;
}

/**
 * Jost text with the design's type scale. Dynamic Type is allowed to grow
 * text up to 1.6× so rows grow instead of clipping (see LAYOUT_AND_HIG.md).
 */
export function Text({
  size = 15,
  weight = 400,
  color: c = color.ink,
  lineHeight,
  letterSpacing,
  uppercase,
  align,
  style,
  children,
  ...rest
}: TextProps) {
  const pt = Math.max(font.minimumPt, size);
  const lh = lineHeight ?? (pt >= 30 ? 1 : 1.3);
  return (
    <RNText
      maxFontSizeMultiplier={1.6}
      {...rest}
      style={[
        {
          fontFamily: fontFamilyFor(weight),
          fontSize: pt,
          lineHeight: Math.round(pt * lh),
          color: c,
          letterSpacing,
          textAlign: align,
          textTransform: uppercase ? 'uppercase' : undefined,
        },
        style,
      ]}
    >
      {children}
    </RNText>
  );
}

/** 11 pt uppercase tracked label: section heads, eyebrow text, button copy. */
export function Label({ letterSpacing = 1.4, size = 11, weight = 400, ...rest }: TextProps) {
  return <Text size={size} weight={weight} uppercase letterSpacing={letterSpacing} {...rest} />;
}

/** 34 pt light screen title. */
export function Display({ size = 34, weight = 300, lineHeight = 1.05, ...rest }: TextProps) {
  return <Text size={size} weight={weight} lineHeight={lineHeight} {...rest} />;
}

/** Secondary 13 pt copy in the `sub` gray. */
export function Sub({ size = 13, color: c = color.sub, ...rest }: TextProps) {
  return <Text size={size} color={c} {...rest} />;
}

export const textStyles = StyleSheet.create({
  underline: { textDecorationLine: 'underline' },
});
