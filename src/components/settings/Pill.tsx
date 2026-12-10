import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { Press, PressProps } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export type PillTone = 'ink' | 'oxblood' | 'outline' | 'quiet';

export interface PillProps extends Omit<PressProps, 'children' | 'style'> {
  title: string;
  /** ink = filled ink; oxblood = filled oxblood; outline = ink hairline; quiet = lineStrong hairline, placeholder-gray text. */
  tone?: PillTone;
  href?: Href;
  /** 11 pt tracked uppercase (default) or 12 pt sentence case (Agree / Not now). */
  text?: 'label' | 'plain';
  minWidth?: number;
  /** Override the text color (e.g. ink text on a quiet pill). */
  color?: string;
  style?: StyleProp<ViewStyle>;
}

/** The 34 pt small pill from the design: Unblock, Follow, Appeal, brand alert levels. Hit area grows to 44 pt. */
export function Pill({ title, tone = 'ink', href, text = 'label', minWidth, color: textColor, style, onPress, ...rest }: PillProps) {
  const router = useRouter();
  const filled = tone === 'ink' || tone === 'oxblood';
  const bg = tone === 'ink' ? color.ink : tone === 'oxblood' ? color.oxblood : 'transparent';
  const border = tone === 'outline' ? color.ink : tone === 'quiet' ? color.lineStrong : undefined;
  const fg = textColor ?? (filled ? color.paper : tone === 'quiet' ? color.placeholder : color.ink);
  return (
    <Press
      {...rest}
      onPress={(e) => {
        onPress?.(e);
        if (href) router.push(href);
      }}
      style={[{ height: 34, minWidth, paddingHorizontal: 14, borderRadius: 17, backgroundColor: bg, borderWidth: border ? 1 : 0, borderColor: border, alignItems: 'center', justifyContent: 'center', alignSelf: 'flex-start' }, style]}
    >
      {text === 'label' ? (
        <Label letterSpacing={1.2} color={fg}>
          {title}
        </Label>
      ) : (
        <Text size={12} color={fg}>
          {title}
        </Text>
      )}
    </Press>
  );
}
