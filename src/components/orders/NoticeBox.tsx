import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';

export type NoticeTone = 'quiet' | 'ink' | 'oxblood' | 'declined' | 'refund';

const TONES: Record<NoticeTone, { bg: string; fg: string }> = {
  quiet: { bg: '#F6F5F2', fg: color.ink },
  ink: { bg: color.ink, fg: color.paper },
  oxblood: { bg: color.oxblood, fg: color.paper },
  declined: { bg: '#FBEDE8', fg: '#6E1F19' },
  refund: { bg: '#EAF4EE', fg: '#1F5A38' },
};

export interface NoticeBoxProps {
  /** 11 pt tracked eyebrow ("Waiting for approval"). */
  title?: string;
  body: string;
  tone?: NoticeTone;
  /** Override the background (CancelOrder's #F2F1EE before canceling). */
  bg?: string;
  bodySize?: number;
  live?: boolean;
  style?: StyleProp<ViewStyle>;
}

/** The rounded 16 pt status box used for declines, approvals and refunds. */
export function NoticeBox({ title, body, tone = 'quiet', bg, bodySize = 14, live = true, style }: NoticeBoxProps) {
  const t = TONES[tone];
  return (
    <View accessibilityRole={live ? 'alert' : undefined} accessibilityLiveRegion={live ? 'polite' : undefined} style={[{ padding: title ? 16 : 14, paddingHorizontal: 16, borderRadius: 16, backgroundColor: bg ?? t.bg, gap: 6 }, style]}>
      {title ? <Label color={t.fg}>{title}</Label> : null}
      <Text size={title ? 15 : bodySize} lineHeight={1.5} color={t.fg}>
        {body}
      </Text>
    </View>
  );
}
