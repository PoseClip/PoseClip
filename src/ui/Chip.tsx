import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Press, PressProps } from './Press';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface ChipProps extends Omit<PressProps, 'children'> {
  label: string;
  selected?: boolean;
  /** radio = one of a group (default), checkbox = many, button = plain action. */
  role?: 'radio' | 'checkbox' | 'button' | 'tab';
  /** 38 pt (default) or 30 pt small chips. */
  size?: 'm' | 's';
  /** Light variant on dark photos: white outline, translucent fill. */
  onDark?: boolean;
  /** Design filter chips: 11 pt uppercase tracked label on a 34 pt pill (Search, Notifications, Drops…). */
  caps?: boolean;
  left?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

/** Selectable pill chip. Selected: ink fill, white text. Unselected: lineStrong outline. */
export function Chip({ label, selected = false, role = 'radio', size = 'm', onDark, caps, left, style, ...rest }: ChipProps) {
  const h = caps ? 34 : size === 'm' ? 38 : 30;
  const bg = selected ? (onDark ? color.paper : color.ink) : onDark ? 'rgba(255,255,255,.14)' : color.paper;
  const fg = selected ? (onDark ? color.ink : color.paper) : onDark ? color.paper : color.ink;
  const border = selected ? (onDark ? color.paper : color.ink) : onDark ? 'rgba(255,255,255,.4)' : color.lineStrong;
  return (
    <Press
      accessibilityRole={role}
      accessibilityState={role === 'button' ? undefined : { selected, checked: role === 'checkbox' ? selected : undefined }}
      {...rest}
      style={[
        {
          height: h,
          paddingHorizontal: size === 'm' ? 14 : 10,
          borderRadius: h / 2,
          borderWidth: 1,
          borderColor: border,
          backgroundColor: bg,
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'row',
          gap: 6,
        },
        style,
      ]}
    >
      {left}
      {caps ? (
        <Label size={11} letterSpacing={1.3} color={fg} numberOfLines={1}>
          {label}
        </Label>
      ) : (
        <Text size={size === 'm' ? 13 : 11} color={fg} numberOfLines={1}>
          {label}
        </Text>
      )}
    </Press>
  );
}

/** Wrapping chip row with the design's 10 pt row gap so 44 pt hit areas never overlap. */
export function ChipRow({ children, style, accessibilityLabel, role = 'radiogroup' }: { children: React.ReactNode; style?: StyleProp<ViewStyle>; accessibilityLabel?: string; role?: 'radiogroup' | 'list' }) {
  return (
    <View accessibilityRole={role} accessibilityLabel={accessibilityLabel} style={[{ flexDirection: 'row', flexWrap: 'wrap', columnGap: 8, rowGap: 10 }, style]}>
      {children}
    </View>
  );
}
