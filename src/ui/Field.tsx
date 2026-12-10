import React, { useState } from 'react';
import { StyleProp, TextInput, TextInputProps, View, ViewStyle } from 'react-native';
import { Label, Text } from '@/theme/Text';
import { color, font } from '@/theme/tokens';

export interface FieldProps extends TextInputProps {
  label: string;
  /** Helper or validation text under the field. */
  hint?: string;
  hintColor?: string;
  /** Wrap for a dark screen. */
  onDark?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  right?: React.ReactNode;
}

/**
 * Underlined text field from the design: 11 pt tracked label, 44 pt input,
 * 1 px ink underline (#1A1A1A in every design, focused or not). The label is tied to the input for VoiceOver.
 */
export function Field({ label, hint, hintColor, onDark, containerStyle, right, style, ...rest }: FieldProps) {
  const [focused, setFocused] = useState(false);
  const fg = onDark ? color.paper : color.ink;
  const line = onDark ? (focused ? color.paper : 'rgba(255,255,255,.5)') : color.ink;
  return (
    <View style={[{ gap: 2 }, containerStyle]}>
      <Label color={onDark ? color.darkText : color.body}>{label}</Label>
      <View style={{ flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: line }}>
        <TextInput
          accessibilityLabel={label}
          placeholderTextColor={onDark ? color.darkMuted : color.placeholder}
          selectionColor={color.oxblood}
          {...rest}
          onFocus={(e) => {
            setFocused(true);
            rest.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            rest.onBlur?.(e);
          }}
          style={[{ flex: 1, height: 44, padding: 0, fontFamily: font.regular, fontSize: 16, color: fg }, style]}
        />
        {right}
      </View>
      {hint ? (
        <Text size={12} color={hintColor ?? (onDark ? color.darkText : color.sub)} accessibilityLiveRegion="polite">
          {hint}
        </Text>
      ) : null}
    </View>
  );
}

/** Filled search-style field (radius 22, `field` background). */
export function BoxField({ label, hint, hintColor, containerStyle, right, style, ...rest }: FieldProps) {
  return (
    <View style={[{ gap: 4 }, containerStyle]}>
      <Label color={color.body}>{label}</Label>
      <View style={{ flexDirection: 'row', alignItems: 'center', height: 44, borderRadius: 22, backgroundColor: color.field, paddingHorizontal: 14 }}>
        <TextInput accessibilityLabel={label} placeholderTextColor={color.placeholder} selectionColor={color.oxblood} {...rest} style={[{ flex: 1, padding: 0, fontFamily: font.regular, fontSize: 15, color: color.ink }, style]} />
        {right}
      </View>
      {hint ? (
        <Text size={12} color={hintColor ?? color.sub}>
          {hint}
        </Text>
      ) : null}
    </View>
  );
}
