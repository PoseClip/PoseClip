import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { Press } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export type HubCardTone = 'outline' | 'surface' | 'ink' | 'alert' | 'urgent';

const TONES: Record<HubCardTone, { bg: string; fg: string; border?: string; radius: number }> = {
  outline: { bg: color.paper, fg: color.ink, border: color.ink, radius: 14 },
  surface: { bg: color.surface, fg: color.ink, radius: 14 },
  ink: { bg: color.ink, fg: color.paper, radius: 14 },
  /** Rose notice (business details due). */
  alert: { bg: '#FBEDE8', fg: '#6E1F19', radius: 14 },
  /** Square oxblood outline (orders to ship). */
  urgent: { bg: color.paper, fg: color.ink, border: color.oxblood, radius: 0 },
};

export interface HubLinkCardProps {
  href: Href;
  tone?: HubCardTone;
  /** Small tracked line above the title, in oxblood. */
  eyebrow?: string;
  title: string;
  titleSize?: number;
  titleWeight?: 400 | 500;
  detail?: string;
  detailColor?: string;
  /** Trailing tracked action ("Ship ›", "Confirm ›"); a plain › when omitted. */
  action?: string;
  actionColor?: string;
  square?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

/** The Seller hub's full-width link cards: 12 × 14 padding, text left, › or a tracked action right. */
export function HubLinkCard({ href, tone = 'outline', eyebrow, title, titleSize = 14, titleWeight = 400, detail, detailColor, action, actionColor, square, style, accessibilityLabel }: HubLinkCardProps) {
  const router = useRouter();
  const t = TONES[tone];
  return (
    <Press
      accessibilityRole="link"
      accessibilityLabel={accessibilityLabel}
      onPress={() => router.push(href)}
      style={[
        {
          marginTop: 16,
          marginHorizontal: 16,
          paddingVertical: 12,
          paddingHorizontal: 14,
          minHeight: 44,
          borderRadius: square ? 0 : t.radius,
          backgroundColor: t.bg,
          borderWidth: t.border ? 1 : 0,
          borderColor: t.border,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
        },
        style,
      ]}
    >
      <View style={{ flex: 1, gap: eyebrow ? 3 : 2 }}>
        {eyebrow ? <Label color={color.oxblood}>{eyebrow}</Label> : null}
        <Text size={titleSize} weight={titleWeight} lineHeight={1.4} color={t.fg}>
          {title}
        </Text>
        {detail ? (
          <Text size={12} color={detailColor ?? color.sub}>
            {detail}
          </Text>
        ) : null}
      </View>
      {action ? (
        <Label letterSpacing={1.2} color={actionColor ?? t.fg}>
          {action}
        </Label>
      ) : (
        <Text size={14} color={t.fg} accessible={false}>
          ›
        </Text>
      )}
    </Press>
  );
}

/** "2 orders to ship · PC-48377 due Dec 3 · Ship ›", the oxblood-outlined callout to SellerFulfill. */
export function OrderToShipRow({ count, nextId, due, href = '/SellerFulfill', style }: { count: number; nextId: string; due: string; href?: Href; style?: StyleProp<ViewStyle> }) {
  return (
    <HubLinkCard
      href={href}
      tone="urgent"
      title={`${count} ${count === 1 ? 'order' : 'orders'} to ship`}
      titleSize={15}
      titleWeight={500}
      detail={`${nextId} due ${due}`}
      detailColor={color.oxblood}
      action="Ship ›"
      style={style}
    />
  );
}
