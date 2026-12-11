import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Display, Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface HubTitleProps {
  /** 11 pt tracked eyebrow ("Seller hub", "Last 7 days"). */
  eyebrow?: string;
  /** Rendered after the eyebrow on the same line (e.g. a ProTag). */
  eyebrowRight?: React.ReactNode;
  /** The eyebrow drawn as a 24 pt gray pill ("Brands and designers"). */
  pill?: boolean;
  title: string;
  titleSize?: number;
  body?: string;
  style?: StyleProp<ViewStyle>;
}

/** Title block used across the Seller hub tools: eyebrow (plain or pill), light title, intro copy. */
export function HubTitle({ eyebrow, eyebrowRight, pill, title, titleSize = 32, body, style }: HubTitleProps) {
  return (
    <View style={[{ paddingTop: pill ? 10 : 4, paddingHorizontal: 16, paddingBottom: pill ? 0 : 14 }, style]}>
      {eyebrow ? (
        pill ? (
          <View style={{ alignSelf: 'flex-start', height: 24, paddingHorizontal: 10, borderRadius: 12, backgroundColor: color.surface, justifyContent: 'center' }}>
            <Label letterSpacing={1.2}>{eyebrow}</Label>
          </View>
        ) : (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Label color={color.sub}>{eyebrow}</Label>
            {eyebrowRight}
          </View>
        )
      ) : null}
      <Display size={titleSize} lineHeight={titleSize >= 34 ? 1.04 : 1.05} accessibilityRole="header" style={{ marginTop: pill ? 12 : 4 }}>
        {title}
      </Display>
      {body ? (
        <Text size={pill ? 15 : 14} lineHeight={pill ? 1.5 : 1.45} color={color.body} style={{ marginTop: pill ? 10 : 8 }}>
          {body}
        </Text>
      ) : null}
    </View>
  );
}

/** 11 pt tracked section label with the design's 20/8 pt spacing. */
export function SectionLabel({ children, style }: { children: string; style?: StyleProp<ViewStyle> }) {
  return (
    <Label color={color.sub} accessibilityRole="header" style={[{ marginTop: 20, marginBottom: 8, marginHorizontal: 16 }, style]}>
      {children}
    </Label>
  );
}
