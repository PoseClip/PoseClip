import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { Press, PressProps } from '@/ui';
import { Label } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface SmallPillProps extends Omit<PressProps, 'children' | 'style'> {
  label: string;
  /** Ink fill with white text; otherwise a 1 pt ink outline. */
  filled?: boolean;
  style?: StyleProp<ViewStyle>;
}

/**
 * The 34 pt action pill from the discover screens ("Follow", "Following", "Change"):
 * 11 pt uppercase, letter-spacing 1.2, radius 17. Hit area grows to 44 pt via Press.
 */
export function SmallPill({ label, filled, style, ...rest }: SmallPillProps) {
  return (
    <Press
      {...rest}
      style={[
        {
          height: 34,
          paddingHorizontal: 14,
          borderRadius: 17,
          borderWidth: 1,
          borderColor: color.ink,
          backgroundColor: filled ? color.ink : 'transparent',
          alignItems: 'center',
          justifyContent: 'center',
        },
        style,
      ]}
    >
      <Label letterSpacing={1.2} color={filled ? color.paper : color.ink}>
        {label}
      </Label>
    </Press>
  );
}

/** Follow / Following toggle next to a designer row. Filled when not yet following, outline once followed. */
export function FollowButton({ name, following, onToggle }: { name: string; following: boolean; onToggle: () => void }) {
  return (
    <SmallPill
      label={following ? 'Following' : 'Follow'}
      filled={!following}
      accessibilityLabel={`${following ? 'Unfollow' : 'Follow'} ${name}`}
      accessibilityState={{ selected: following }}
      onPress={onToggle}
    />
  );
}
