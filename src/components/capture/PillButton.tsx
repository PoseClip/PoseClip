import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { Press, PressProps } from '@/ui';
import { Label } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface PillButtonProps extends Omit<PressProps, 'children' | 'style'> {
  title: string;
  /** Navigate here on press (in addition to onPress). */
  href?: Href;
  left?: React.ReactNode;
  /** Toggle state for aria-pressed buttons ("Voice on"). */
  pressed?: boolean;
  /** Tracking of the label. Design: 1.2 on the controls, 1.4 on the Angle Proof link. */
  letterSpacing?: number;
  style?: StyleProp<ViewStyle>;
}

/** 44 pt outlined pill on dark (darkOutline border, white tracked 11 pt): Voice on, Skip, the Angle Proof link. */
export function PillButton({ title, href, left, pressed, letterSpacing = 1.2, style, onPress, ...rest }: PillButtonProps) {
  const router = useRouter();
  return (
    <Press
      {...rest}
      accessibilityState={pressed === undefined ? rest.accessibilityState : { ...(rest.accessibilityState ?? {}), selected: pressed }}
      onPress={(e) => {
        onPress?.(e);
        if (href) router.push(href);
      }}
      style={[{ minWidth: 64, height: 44, paddingHorizontal: 16, borderRadius: 22, borderWidth: 1, borderColor: color.darkOutline, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 }, style]}
    >
      {left}
      <Label letterSpacing={letterSpacing} color={color.paper}>
        {title}
      </Label>
    </Press>
  );
}
