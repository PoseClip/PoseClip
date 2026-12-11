import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Press, Icon } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

/** Eyebrow + 32 pt light title + optional 14 pt body: "Seller hub / Go live / Show your pieces…". */
export function PageIntro({ eyebrow, title, body, style }: { eyebrow: string; title: string; body?: string; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ paddingTop: 4, paddingHorizontal: 16, paddingBottom: 14 }, style]}>
      <Label color={color.sub}>{eyebrow}</Label>
      <Text size={32} weight={300} lineHeight={1.05} accessibilityRole="header" style={{ marginTop: 4 }}>
        {title}
      </Text>
      {body ? (
        <Text size={14} lineHeight={1.45} color={color.body} style={{ marginTop: 8 }}>
          {body}
        </Text>
      ) : null}
    </View>
  );
}

/** The oxblood 20 pt "PRO" tag beside a section label. */
export function ProBadge() {
  return (
    <View accessibilityLabel="Pro" style={{ height: 20, paddingHorizontal: 8, borderRadius: 10, backgroundColor: color.oxblood, justifyContent: 'center' }}>
      <Text size={11} weight={500} letterSpacing={1.2} color={color.paper}>
        PRO
      </Text>
    </View>
  );
}

/** 11 pt section label with the 1 pt ink rule above it; `pro` adds the PRO tag. */
export function SectionRule({ children, pro, style }: { children: string; pro?: boolean; style?: StyleProp<ViewStyle> }) {
  return (
    <View accessibilityRole="header" style={[{ paddingTop: 8, borderTopWidth: 1, borderTopColor: color.ink, flexDirection: 'row', alignItems: 'center', gap: 6 }, style]}>
      <Label color={color.sub}>{children}</Label>
      {pro ? <ProBadge /> : null}
    </View>
  );
}

/** 12 pt gray fine print under a control. */
export function FinePrint({ children, style }: { children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  return (
    <Text size={12} lineHeight={1.5} color={color.sub} style={style}>
      {children}
    </Text>
  );
}

/** Free plan: the blush banner that sends to Pro plans ("Try Pro ›"). */
export function ProLockBanner({ children, action = 'Try Pro ›', onPress, style }: { children: string; action?: string; onPress: () => void; style?: StyleProp<ViewStyle> }) {
  return (
    <Press accessibilityRole="link" accessibilityLabel={`${children} ${action.replace(' ›', '')}`} onPress={onPress} style={[{ padding: 12, paddingHorizontal: 14, borderRadius: 14, backgroundColor: '#FBEDE8', flexDirection: 'row', alignItems: 'center', gap: 10 }, style]}>
      <Icon name="lock" size={14} color={color.oxblood} strokeWidth={1.6} />
      <Text size={13} lineHeight={1.4} color={color.oxblood} style={{ flex: 1 }}>
        {children}
      </Text>
      <Label letterSpacing={1.2} color={color.oxblood}>
        {action}
      </Label>
    </Press>
  );
}

/** A small "Pro only · See Pro plans ›" link shown under a Pro section when the plan is Free. */
export function ProLockNote({ onPress }: { onPress: () => void }) {
  return (
    <Press accessibilityRole="link" accessibilityLabel="Pro only. See Pro plans" onPress={onPress} style={{ minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 8, alignSelf: 'flex-start' }}>
      <Icon name="lock" size={14} color={color.oxblood} strokeWidth={1.6} />
      <Text size={13} color={color.oxblood}>
        Pro only · See Pro plans ›
      </Text>
    </Press>
  );
}
