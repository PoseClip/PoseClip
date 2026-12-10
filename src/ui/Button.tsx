import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { Press, PressProps } from './Press';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export type ButtonVariant = 'filled' | 'outline' | 'text' | 'filledLight' | 'outlineLight' | 'oxblood';
export type ButtonSize = 'l' | 'm' | 's';

export interface ButtonProps extends Omit<PressProps, 'children'> {
  title: string;
  variant?: ButtonVariant;
  /** l = 52 pt (primary), m = 46 pt, s = 38/40 pt. */
  size?: ButtonSize;
  /** Navigate here on press (in addition to onPress). */
  href?: Href;
  /** Use replace instead of push when navigating. */
  replace?: boolean;
  left?: React.ReactNode;
  right?: React.ReactNode;
  fullWidth?: boolean;
  style?: StyleProp<ViewStyle>;
}

const heights: Record<ButtonSize, number> = { l: 52, m: 46, s: 40 };

/**
 * The design's pill button: 11 pt uppercase, letter-spacing 2, radius 26.
 * One filled primary button per screen; secondary actions are outline or text.
 */
export function Button({ title, variant = 'filled', size = 'l', href, replace, left, right, fullWidth = true, style, onPress, ...rest }: ButtonProps) {
  const router = useRouter();
  const h = heights[size];
  const isText = variant === 'text';
  const bg =
    variant === 'filled' ? color.ink : variant === 'filledLight' ? color.paper : variant === 'oxblood' ? color.oxblood : 'transparent';
  const border = variant === 'outline' ? color.ink : variant === 'outlineLight' ? color.paper : undefined;
  const fg = variant === 'filled' || variant === 'oxblood' ? color.paper : variant === 'outlineLight' ? color.paper : color.ink;

  return (
    <Press
      {...rest}
      onPress={(e) => {
        onPress?.(e);
        if (href) (replace ? router.replace : router.push)(href);
      }}
      style={[
        {
          height: h,
          minHeight: 44,
          borderRadius: h / 2,
          backgroundColor: bg,
          borderWidth: border ? 1 : 0,
          borderColor: border,
          paddingHorizontal: isText ? 8 : size === 's' ? 14 : 20,
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'row',
          gap: 6,
          alignSelf: fullWidth ? 'stretch' : 'flex-start',
        },
        style,
      ]}
    >
      {left}
      {isText ? (
        <Text size={13} color={fg} style={{ textDecorationLine: 'underline' }}>
          {title}
        </Text>
      ) : (
        <Label size={11} weight={variant === 'filledLight' ? 500 : 400} letterSpacing={size === 'l' ? 2 : 1.4} color={fg}>
          {title}
        </Label>
      )}
      {right}
    </Press>
  );
}

/** Two buttons side by side, as in "View piece | Add to bag". */
export function ButtonRow({ children, style }: { children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[{ flexDirection: 'row', gap: 8 }, style]}>{React.Children.map(children, (c) => <View style={{ flex: 1 }}>{c}</View>)}</View>;
}
