import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Press } from '@/ui';
import { Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { SHOOT_MODES, ShootMode } from './angles';

export interface ModePickerProps {
  value: ShootMode;
  onChange: (mode: ShootMode) => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

/** Auto · Manual · 360° Clip, an underlined radio strip centered under the shot list. */
export function ModePicker({ value, onChange, disabled, style }: ModePickerProps) {
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel="Capture mode" style={[{ flexDirection: 'row', justifyContent: 'center', gap: 26, marginTop: 10 }, style]}>
      {SHOOT_MODES.map((m) => {
        const on = m === value;
        return (
          <Press
            key={m}
            accessibilityRole="radio"
            accessibilityState={{ checked: on, selected: on }}
            disabled={disabled}
            pressScale={0.97}
            onPress={() => onChange(m)}
            style={{ height: 40, paddingHorizontal: 2, justifyContent: 'center', borderBottomWidth: 1, borderBottomColor: on ? color.paper : 'transparent' }}
          >
            <Label letterSpacing={2} color={on ? color.paper : color.darkMuted}>
              {m}
            </Label>
          </Press>
        );
      })}
    </View>
  );
}
