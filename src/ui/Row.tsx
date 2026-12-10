import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { Press } from './Press';
import { Icon } from './Icon';
import { Text, Sub, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface RowProps {
  title: string;
  /** Secondary line under the title. */
  detail?: string;
  /** Value shown at the right before the chevron, e.g. "Everyone". */
  value?: string;
  href?: Href;
  onPress?: () => void;
  /** Right-side control (Switch, badge). Replaces the chevron. */
  right?: React.ReactNode;
  left?: React.ReactNode;
  /** Hide the chevron even when the row navigates. */
  noChevron?: boolean;
  /** Oxblood title for destructive rows. */
  destructive?: boolean;
  /** Remove the bottom hairline (last row in a card). */
  last?: boolean;
  minHeight?: number;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

/**
 * Settings-style row: 52 pt min height, 15 pt title, hairline below.
 * Whole row is the tap target when it navigates.
 */
export function Row({ title, detail, value, href, onPress, right, left, noChevron, destructive, last, minHeight = 52, style, accessibilityLabel }: RowProps) {
  const router = useRouter();
  const tappable = !!href || !!onPress;
  const content = (
    <View
      style={[
        {
          minHeight,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          borderBottomWidth: last ? 0 : 1,
          borderBottomColor: color.line,
          paddingVertical: 8,
        },
        style,
      ]}
    >
      {left}
      <View style={{ flex: 1, gap: 2 }}>
        <Text size={15} color={destructive ? color.oxblood : color.ink}>
          {title}
        </Text>
        {detail ? <Sub size={12}>{detail}</Sub> : null}
      </View>
      {right ?? (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          {value ? (
            <Text size={14} color={color.sub}>
              {value}
            </Text>
          ) : null}
          {tappable && !noChevron ? <Icon name="chevronRight" size={16} color={color.sub} /> : null}
        </View>
      )}
    </View>
  );
  if (!tappable) return content;
  return (
    <Press
      pressScale={1}
      accessibilityLabel={accessibilityLabel}
      onPress={() => {
        onPress?.();
        if (href) router.push(href);
      }}
    >
      {content}
    </Press>
  );
}

/** Section heading above a group of rows: 11 pt uppercase tracked in `sub`. */
export function SectionTitle({ children, style }: { children: string; style?: StyleProp<ViewStyle> }) {
  return (
    <Label weight={500} color={color.sub} style={[{ marginBottom: 4 }, style]} accessibilityRole="header">
      {children}
    </Label>
  );
}

/** Group with 18 pt top padding and 16 pt sides, as in Settings. */
export function Section({ title, children, style }: { title?: string; children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  return (
    <View accessibilityLabel={title} style={[{ paddingTop: 18, paddingHorizontal: 16 }, style]}>
      {title ? <SectionTitle>{title}</SectionTitle> : null}
      {children}
    </View>
  );
}
