import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Icon, IconName } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface NoteProps {
  children: React.ReactNode;
  /** Leading 18 pt line icon (the lock on the teen Messages screen). */
  icon?: IconName;
  /** Background. Defaults to surface; DataExport's confirmation uses the green #EAF4EE. */
  background?: string;
  textColor?: string;
  size?: number;
  radius?: number;
  padding?: number;
  /** role="status" / aria-live in the design. */
  live?: boolean;
  style?: StyleProp<ViewStyle>;
}

/** The design's soft gray explanation box: 13 pt body text on `surface`, optional icon. */
export function Note({ children, icon, background = color.surface, textColor = color.body, size = 13, radius = 14, padding = 14, live, style }: NoteProps) {
  return (
    <View accessibilityLiveRegion={live ? 'polite' : undefined} style={[{ padding, paddingHorizontal: padding, borderRadius: radius, backgroundColor: background, flexDirection: 'row', gap: 10, alignItems: 'flex-start' }, style]}>
      {icon ? (
        <View style={{ marginTop: 1 }}>
          <Icon name={icon} size={18} color={color.ink} strokeWidth={1.5} />
        </View>
      ) : null}
      <Text size={size} lineHeight={1.5} color={textColor} style={{ flex: 1 }}>
        {children}
      </Text>
    </View>
  );
}
