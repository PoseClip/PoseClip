import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Href } from 'expo-router';
import { Button, Press } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

/** Fit-tag colors from design/FitReport. */
export const FIT_COLORS = { small: color.oxblood, true: color.ink, large: '#BDB6A8', largeText: '#8C8478', fixBg: '#FBEDE8', fixText: '#6E1F19' } as const;

/** Big-number tile: "Returns, fit-tagged 7%". `outline` draws the hairline variant. */
export function StatTile({ label, value, outline }: { label: string; value: string; outline?: boolean }) {
  return (
    <View
      accessible
      accessibilityLabel={`${label}: ${value}`}
      style={{ flex: 1, padding: 12, borderRadius: 14, gap: 2, backgroundColor: outline ? 'transparent' : color.surface, borderWidth: outline ? 1 : 0, borderColor: color.line }}
    >
      <Label color={color.sub}>{label}</Label>
      <Text size={30} weight={300}>
        {value}
      </Text>
    </View>
  );
}

export interface PieceFit {
  name: string;
  /** Creator fit tags on this piece. */
  n: number;
  /** Percent of tags: runs small, true to size, runs large. */
  small: number;
  true: number;
  large: number;
  line: string;
  fix: string;
}

/**
 * One piece in the fit report: name and tag count, the small / true / large bar,
 * the summary line, and (when open) the suggested fix in a blush callout.
 */
export function FitBarRow({ piece, open, onToggle }: { piece: PieceFit; open: boolean; onToggle: () => void }) {
  return (
    <Press
      pressScale={0.99}
      accessibilityLabel={`${piece.name}, ${piece.n} creator tags. ${piece.small}% runs small, ${piece.true}% true to size, ${piece.large}% runs large. ${piece.line}`}
      accessibilityHint={open ? undefined : 'Shows the suggested fix'}
      accessibilityState={{ expanded: open }}
      onPress={onToggle}
      style={{ paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: color.line, gap: 8 }}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
        <Text size={15} weight={500} style={{ flexShrink: 1 }}>
          {piece.name}
        </Text>
        <Text size={12} color={color.sub}>
          {piece.n} creator tags
        </Text>
      </View>
      <View accessible={false} style={{ flexDirection: 'row', height: 10, borderRadius: 5, overflow: 'hidden', gap: 2 }}>
        <View style={{ flex: piece.small, backgroundColor: FIT_COLORS.small }} />
        <View style={{ flex: piece.true, backgroundColor: FIT_COLORS.true }} />
        <View style={{ flex: piece.large, backgroundColor: FIT_COLORS.large }} />
      </View>
      <Text size={12} color={color.sub}>
        {piece.line}
      </Text>
      {open ? (
        <View style={{ paddingVertical: 10, paddingHorizontal: 12, borderRadius: 12, backgroundColor: FIT_COLORS.fixBg }}>
          <Text size={13} lineHeight={1.45} color={FIT_COLORS.fixText}>
            {piece.fix}
          </Text>
        </View>
      ) : null}
    </Press>
  );
}

/** "■ Runs small ■ True to size ■ Runs large" key under the bars. */
export function FitLegend({ style }: { style?: StyleProp<ViewStyle> }) {
  // The squares stay gray as in the design; the labels carry the colors.
  const item = (label: string, textColor: string = color.sub) => (
    <Text size={12} color={color.sub}>
      ■{' '}
      <Text size={12} color={textColor}>
        {label}
      </Text>
    </Text>
  );
  return (
    <View accessible accessibilityLabel="Key: oxblood runs small, black true to size, sand runs large" style={[{ flexDirection: 'row', flexWrap: 'wrap', gap: 14 }, style]}>
      {item('Runs small', FIT_COLORS.small)}
      {item('True to size')}
      {item('Runs large', FIT_COLORS.largeText)}
    </View>
  );
}

/** Ink card with an ember eyebrow, body copy and a white pill link ("Why it pays · Set creator rate"). */
export function InkCard({ eyebrow, body, actionLabel, actionHref }: { eyebrow: string; body: string; actionLabel: string; actionHref: Href }) {
  return (
    <View style={{ padding: 14, borderRadius: 14, backgroundColor: color.ink, gap: 6 }}>
      <Label color={color.ember}>{eyebrow}</Label>
      <Text size={14} lineHeight={1.5} color={color.paper}>
        {body}
      </Text>
      <Button
        title={actionLabel}
        variant="filledLight"
        size="s"
        fullWidth={false}
        href={actionHref}
        accessibilityRole="link"
        style={{ marginTop: 4, height: 38, borderRadius: 19 }}
      />
    </View>
  );
}
