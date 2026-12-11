import React from 'react';
import { View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { color } from '@/theme/tokens';

/**
 * Verified marks from the inbox designs.
 *  - 'dot': the 18 pt ink circle with a white tick pinned to an avatar's corner (Inbox rows).
 *  - 'seal': the 13 pt oxblood circle next to the name in the Chat header ("Verified seller").
 */
export function VerifiedBadge({ variant = 'dot', label = 'Verified seller' }: { variant?: 'dot' | 'seal'; label?: string }) {
  if (variant === 'seal') {
    return (
      <Svg width={13} height={13} viewBox="0 0 24 24" accessibilityRole="image" accessibilityLabel={label}>
        <Circle cx={12} cy={12} r={10} fill={color.oxblood} />
        <Path d="M7 12l3 3 7-7" fill="none" stroke={color.paper} strokeWidth={2.6} />
      </Svg>
    );
  }
  return (
    <View accessible={false} style={{ position: 'absolute', right: -2, bottom: -2, width: 18, height: 18, borderRadius: 9, backgroundColor: color.ink, borderWidth: 2, borderColor: color.paper, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={8} height={8} viewBox="0 0 24 24">
        <Path d="M5 12l5 5 9-10" fill="none" stroke={color.paper} strokeWidth={4} />
      </Svg>
    </View>
  );
}
