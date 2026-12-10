import React from 'react';
import Svg, { Path } from 'react-native-svg';
import { Press } from '@/ui';
import { color } from '@/theme/tokens';

/** The bell outline from the design (24-unit grid). Filled when the alert is on. */
export function BellGlyph({ size = 18, stroke = color.ink, fill = 'none', strokeWidth = 1.5 }: { size?: number; stroke?: string; fill?: string; strokeWidth?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={stroke} strokeWidth={strokeWidth} accessible={false}>
      <Path d="M6 16V11a6 6 0 0112 0v5l2 2H4z M10 20a2 2 0 004 0" />
    </Svg>
  );
}

/**
 * 44 pt round alert toggle (design/Drops): ink outline when off, oxblood fill
 * with a white bell when on. A pressed-state button, as the design marks it.
 */
export function BellToggle({ on, onToggle, accessibilityLabel }: { on: boolean; onToggle: () => void; accessibilityLabel: string }) {
  return (
    <Press
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ selected: on }}
      haptic="light"
      onPress={onToggle}
      style={{
        width: 44,
        height: 44,
        borderRadius: 22,
        borderWidth: 1,
        borderColor: on ? color.oxblood : color.ink,
        backgroundColor: on ? color.oxblood : 'transparent',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <BellGlyph fill={on ? color.paper : 'none'} stroke={on ? color.paper : color.ink} />
    </Press>
  );
}
