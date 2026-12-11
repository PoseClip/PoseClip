import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface NoticeCardProps {
  /** 11 pt tracked eyebrow, e.g. "Waiting for approval". */
  label: string;
  /** 16 pt main line. */
  body: React.ReactNode;
  /** Optional 13 pt follow-up line in body gray. */
  note?: string;
  style?: StyleProp<ViewStyle>;
}

/** The surface-gray status card (radius 16, 18 pt padding) used after a request is sent or decided. */
export function NoticeCard({ label, body, note, style }: NoticeCardProps) {
  return (
    <View accessibilityLiveRegion="polite" style={[{ padding: 18, borderRadius: 16, backgroundColor: color.field, gap: 6 }, style]}>
      <Label color={color.sub}>{label}</Label>
      <Text size={16} lineHeight={1.45}>
        {body}
      </Text>
      {note ? (
        <Text size={13} lineHeight={1.5} color={color.body} style={{ marginTop: 2 }}>
          {note}
        </Text>
      ) : null}
    </View>
  );
}
