import React, { useState } from 'react';
import { StyleProp, TextInput, TextInputProps, View, ViewStyle } from 'react-native';
import { Press } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color, font } from '@/theme/tokens';
import { Glyph } from '@/components/social';
import { mailTo } from './links';

export interface TextAreaProps extends TextInputProps {
  label: string;
  /** Tracked label color. Contact uses ink, Take It Down uses sub. */
  labelColor?: string;
  minHeight?: number;
  containerStyle?: StyleProp<ViewStyle>;
}

/**
 * The design's boxed multi-line field: 11 pt tracked label, 1 px lineStrong box
 * with 12 pt radius, 15 pt text. The box darkens to ink while focused.
 */
export function TextArea({ label, labelColor = color.ink, minHeight = 130, containerStyle, style, ...rest }: TextAreaProps) {
  const [focused, setFocused] = useState(false);
  return (
    <View style={[{ gap: 8 }, containerStyle]}>
      <Label letterSpacing={1.5} color={labelColor}>
        {label}
      </Label>
      <TextInput
        accessibilityLabel={label}
        multiline
        textAlignVertical="top"
        placeholderTextColor={color.placeholder}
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
        style={[{ minHeight, borderWidth: 1, borderColor: focused ? color.ink : color.lineStrong, borderRadius: 12, padding: 12, fontFamily: font.regular, fontSize: 15, lineHeight: 22, color: color.ink }, style]}
      />
    </View>
  );
}

const PAPERCLIP = 'M21 11l-9 9a5 5 0 01-7-7l9-9a3.5 3.5 0 015 5l-9 9a2 2 0 01-3-3l8-8';
const UPLOAD = 'M12 16V4M6 10l6-6 6 6M4 20h16';

export interface AttachButtonProps {
  /** "Attach a screenshot" / "screenshot.png attached ✓". */
  label: string;
  /** Small gray line under the label (Verified: "Registration, invoice or press · PDF or photo"). */
  hint?: string;
  attached: boolean;
  onPress: () => void;
  icon?: 'paperclip' | 'upload';
  minHeight?: number;
  style?: StyleProp<ViewStyle>;
}

/** Dashed drop-zone button from Contact and Verified: #8E8E88 dashed border, #F7F7F5 fill, radius 12. */
export function AttachButton({ label, hint, attached, onPress, icon = 'paperclip', minHeight = 48, style }: AttachButtonProps) {
  const column = !!hint;
  return (
    <Press
      accessibilityLabel={label}
      accessibilityState={{ selected: attached }}
      onPress={onPress}
      style={[
        {
          minHeight,
          borderWidth: 1.5,
          borderStyle: 'dashed',
          borderColor: '#8E8E88',
          borderRadius: 12,
          backgroundColor: '#F7F7F5',
          flexDirection: column ? 'column' : 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: column ? 4 : 8,
          paddingHorizontal: 12,
          paddingVertical: column ? 10 : 0,
        },
        style,
      ]}
    >
      <Glyph d={icon === 'upload' ? UPLOAD : PAPERCLIP} size={icon === 'upload' ? 20 : 18} color={color.ink} strokeWidth={1.5} />
      <Text size={13}>{label}</Text>
      {hint ? (
        <Text size={11} color={color.sub} align="center">
          {hint}
        </Text>
      ) : null}
    </Press>
  );
}

export interface MailRowProps {
  title: string;
  address: string;
  minHeight?: number;
  /** Hide the hairline below. */
  last?: boolean;
}

/** "Orders, returns and your account · support@poseclip.com" row that opens the phone's mail app. */
export function MailRow({ title, address, minHeight = 48, last }: MailRowProps) {
  return (
    <Press
      accessibilityRole="link"
      accessibilityLabel={`${title}, email ${address}`}
      pressScale={1}
      onPress={() => mailTo(address)}
      style={{ minHeight, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 10, borderBottomWidth: last ? 0 : 1, borderBottomColor: color.line }}
    >
      <Text size={14} style={{ flexShrink: 1 }}>
        {title}
      </Text>
      <Text size={13} color={color.sub}>
        {address}
      </Text>
    </Press>
  );
}

/** Inline underlined link inside a paragraph (phone numbers, e-mail addresses). */
export function InlineLink({ children, onPress, color: c = color.ink, size }: { children: string; onPress: () => void; color?: string; size?: number }) {
  return (
    <Text size={size} color={c} accessibilityRole="link" onPress={onPress} style={{ textDecorationLine: 'underline' }}>
      {children}
    </Text>
  );
}
