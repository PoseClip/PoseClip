import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface NoteCardProps {
  /** 11 pt tracked eyebrow line. */
  eyebrow: string;
  eyebrowColor?: string;
  /** Filled: the #F2F2EF status card. Outline: the lineStrong-bordered Pro card. */
  variant?: 'filled' | 'outline';
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

/** The status card from Waitlist/Invites: eyebrow + a paragraph, 16 pt padding, no radius. */
export function NoteCard({ eyebrow, eyebrowColor = color.sub, variant = 'filled', children, style, accessibilityLabel }: NoteCardProps) {
  const filled = variant === 'filled';
  return (
    <View
      accessible
      accessibilityLabel={accessibilityLabel}
      style={[
        filled
          ? { marginTop: 16, marginHorizontal: 16, padding: 16, backgroundColor: color.field, gap: 6 }
          : { marginTop: 8, marginHorizontal: 16, paddingVertical: 14, paddingHorizontal: 16, borderWidth: 1, borderColor: color.lineStrong, gap: 4 },
        style,
      ]}
    >
      <Label color={eyebrowColor}>{eyebrow}</Label>
      {typeof children === 'string' ? (
        <Text size={filled ? 16 : 14} lineHeight={1.45}>
          {children}
        </Text>
      ) : (
        children
      )}
    </View>
  );
}
