import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Press } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface KeypadProps {
  onDigit: (d: string) => void;
  onDelete: () => void;
  /** White keys on a dark lock screen. */
  onDark?: boolean;
  /** Bottom-left slot (the designs put "Use Face ID" or nothing there). */
  leftSlot?: React.ReactNode;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

const KEY = 76;
const ROW_GAP = 16;
const COL_GAP = 28;
const DIGITS = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

/**
 * The designs' 3 × 4 keypad: 76 pt outlined circles, 30 pt light digits,
 * 16 pt between rows and 28 pt between columns; last row is slot · 0 · delete.
 */
export function Keypad({ onDigit, onDelete, onDark, leftSlot, disabled, style }: KeypadProps) {
  const fg = onDark ? color.paper : color.ink;
  const ring = onDark ? 'rgba(255,255,255,.35)' : color.lineStrong;
  const key = (d: string) => (
    <Press
      key={d}
      accessibilityLabel={d}
      disabled={disabled}
      onPress={() => onDigit(d)}
      style={{ width: KEY, height: KEY, borderRadius: KEY / 2, borderWidth: 1, borderColor: ring, alignItems: 'center', justifyContent: 'center' }}
    >
      <Text size={30} weight={300} color={fg} lineHeight={1}>
        {d}
      </Text>
    </Press>
  );
  return (
    <View accessibilityRole="none" accessibilityLabel="Keypad" style={[{ alignItems: 'center', gap: ROW_GAP }, style]}>
      {[0, 3, 6].map((r) => (
        <View key={r} style={{ flexDirection: 'row', gap: COL_GAP }}>
          {DIGITS.slice(r, r + 3).map(key)}
        </View>
      ))}
      <View style={{ flexDirection: 'row', gap: COL_GAP }}>
        <View style={{ width: KEY, height: KEY, alignItems: 'center', justifyContent: 'center' }}>{leftSlot}</View>
        {key('0')}
        <Press accessibilityLabel="Delete" disabled={disabled} onPress={onDelete} style={{ width: KEY, height: KEY, alignItems: 'center', justifyContent: 'center' }}>
          <Svg width={26} height={26} viewBox="0 0 24 24" accessible={false} importantForAccessibility="no">
            <Path d="M8 5h12v14H8l-5-7z M11 9l6 6 M17 9l-6 6" fill="none" stroke={fg} strokeWidth={1.4} />
          </Svg>
        </Press>
      </View>
    </View>
  );
}

/** Height of the keypad block (4 rows + 3 gaps), for laying out the copy above it. */
export const KEYPAD_HEIGHT = KEY * 4 + ROW_GAP * 3;
