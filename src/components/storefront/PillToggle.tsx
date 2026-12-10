import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { Press } from '@/ui';
import { Label } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface PillToggleProps {
  on: boolean;
  onLabel: string;
  offLabel: string;
  onPress: () => void;
  /** Accessibility label; defaults to the visible copy. */
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * 50 pt pill on a dark page (Storefront "Notify me at launch", "Follow Lune Atelier"):
 * white fill when off, white outline once on. Announced as a toggle (aria-pressed).
 */
export function PillToggle({ on, onLabel, offLabel, onPress, accessibilityLabel, style }: PillToggleProps) {
  return (
    <Press
      accessibilityLabel={accessibilityLabel ?? (on ? onLabel : offLabel)}
      accessibilityRole="togglebutton"
      accessibilityState={{ checked: on }}
      haptic="light"
      onPress={onPress}
      style={[
        { height: 50, paddingHorizontal: 26, borderRadius: 25, borderWidth: on ? 1 : 0, borderColor: color.paper, backgroundColor: on ? 'transparent' : color.paper, alignItems: 'center', justifyContent: 'center' },
        style,
      ]}
    >
      <Label letterSpacing={2} color={on ? color.paper : color.ink}>
        {on ? onLabel : offLabel}
      </Label>
    </Press>
  );
}
