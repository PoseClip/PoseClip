import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { Press } from '@/ui';
import { Label } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface FollowButtonProps {
  /** Shown as the outlined "on" state. */
  on: boolean;
  /** Copy for each state. Defaults: Following / Follow. */
  onLabel?: string;
  offLabel?: string;
  onPress: () => void;
  /** Who this follows, for the accessibility label. */
  name: string;
  /** s = 34 pt pill in lists, m = 40 pt half-width button on profiles. */
  size?: 's' | 'm';
  /** Off state: 1 pt ink border instead of a fill (design's keep/delete chips). */
  offOutline?: boolean;
  style?: StyleProp<ViewStyle>;
}

/** Follow / Following pill: ink fill when not yet following, ink outline once following. */
export function FollowButton({ on, onLabel = 'Following', offLabel = 'Follow', onPress, name, size = 's', offOutline, style }: FollowButtonProps) {
  const h = size === 's' ? 34 : 40;
  const outline = on || offOutline;
  return (
    <Press
      accessibilityLabel={`${on ? onLabel : offLabel} ${name}`}
      accessibilityState={{ selected: on }}
      onPress={onPress}
      style={[
        { height: h, paddingHorizontal: 14, borderRadius: h / 2, borderWidth: outline ? 1 : 0, borderColor: color.ink, backgroundColor: outline ? 'transparent' : color.ink, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 6 },
        style,
      ]}
    >
      <Label letterSpacing={size === 's' ? 1.2 : 1.4} color={outline ? color.ink : color.paper}>
        {on ? onLabel : offLabel}
      </Label>
    </Press>
  );
}
