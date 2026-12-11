import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomBar, Button, Chip, Press } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

/**
 * Pieces shared by the brand tools in the Seller hub (FitCasting, FitLab,
 * FitPassport, FitReport): the eyebrow pill, section labels, the gray summary
 * card, the numbered list, checkbox build rows, option pills and the CTA bar.
 */

/** "Brands · before launch": 24 pt surface pill above the title. */
export function Eyebrow({ children, style }: { children: string; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ alignSelf: 'flex-start', height: 24, paddingHorizontal: 10, borderRadius: 12, backgroundColor: color.surface, justifyContent: 'center' }, style]}>
      <Label letterSpacing={1.2}>{children}</Label>
    </View>
  );
}

/** 11 pt tracked gray label with the design's 20 / 16 / 8 margins. */
export function FitSectionLabel({ children, style }: { children: string; style?: StyleProp<ViewStyle> }) {
  return (
    <Label color={color.sub} accessibilityRole="header" style={[{ marginTop: 20, marginHorizontal: 16, marginBottom: 8 }, style]}>
      {children}
    </Label>
  );
}

/** Surface card with a title and a gray detail line ("Maison Verre · Spring tailoring"). */
export function InfoCard({ title, detail, style }: { title: string; detail: string; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ marginHorizontal: 16, padding: 14, borderRadius: 14, backgroundColor: color.surface, gap: 8 }, style]}>
      <Text size={16}>{title}</Text>
      <Text size={13} color={color.sub}>
        {detail}
      </Text>
    </View>
  );
}

export interface SummaryLine {
  k: string;
  v: string;
  /** The total line is semibold. */
  strong?: boolean;
}

/** Key/value lines in a surface card: "Creators get (75%) … $375", "You pay … $750". */
export function SummaryCard({ rows, style }: { rows: SummaryLine[]; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ marginHorizontal: 16, padding: 14, borderRadius: 14, backgroundColor: color.surface, gap: 8 }, style]}>
      {rows.map((r) => (
        <View key={r.k} accessible accessibilityLabel={`${r.k}: ${r.v}`} style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 10 }}>
          <Text size={14} weight={r.strong ? 600 : 400} style={{ flexShrink: 1 }}>
            {r.k}
          </Text>
          <Text size={14} weight={r.strong ? 600 : 400} align="right" style={{ flexShrink: 1 }}>
            {r.v}
          </Text>
        </View>
      ))}
    </View>
  );
}

export interface ListItem {
  icon: string;
  t: string;
  b: string;
}

/** "How it works" / sample report list: 32 pt surface disc, title, gray body, under an ink rule. */
export function DiscList({ items, style }: { items: ListItem[]; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ marginHorizontal: 16, borderTopWidth: 1, borderTopColor: color.ink }, style]}>
      {items.map((p) => (
        <View key={p.t} style={{ flexDirection: 'row', gap: 14, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: color.line }}>
          <View accessible={false} style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: color.surface, alignItems: 'center', justifyContent: 'center' }}>
            <Text size={p.icon.length > 2 ? 11 : 14} numberOfLines={1}>
              {p.icon}
            </Text>
          </View>
          <View style={{ flex: 1, gap: 2 }}>
            <Text size={15}>{p.t}</Text>
            <Text size={13} lineHeight={1.45} color={color.sub}>
              {p.b}
            </Text>
          </View>
        </View>
      ))}
    </View>
  );
}

/** Full-width checkbox row (Builds to cast): 48 pt, 12 pt radius, ink when ticked. */
export function CheckPill({ label, detail, checked, onToggle }: { label: string; detail: string; checked: boolean; onToggle: () => void }) {
  return (
    <Press
      accessibilityRole="checkbox"
      accessibilityLabel={`${label}, ${detail}`}
      accessibilityState={{ checked }}
      haptic="selection"
      pressScale={0.98}
      onPress={onToggle}
      style={{
        minHeight: 48,
        paddingHorizontal: 14,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: color.ink,
        backgroundColor: checked ? color.ink : 'transparent',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 10,
      }}
    >
      <Text size={14} color={checked ? color.paper : color.ink}>
        {label}
      </Text>
      <Text size={12} color={checked ? color.line : color.sub}>
        {detail}
      </Text>
    </Press>
  );
}

/** The design's 40 pt ink-outlined option pill, built on the kit Chip (radio by default). */
export function OptionPill({ label, selected, onPress, fill, accessibilityLabel }: { label: string; selected: boolean; onPress: () => void; fill?: boolean; accessibilityLabel?: string }) {
  return (
    <Chip
      label={label}
      selected={selected}
      onPress={onPress}
      haptic="selection"
      accessibilityLabel={accessibilityLabel}
      style={[{ height: 40, borderRadius: 20, borderColor: color.ink }, fill ? { flex: 1, flexBasis: 0, paddingHorizontal: 6 } : null]}
    />
  );
}

/** Wrapping (or, with `grid`, equal-width) radio group of OptionPills, 8 pt apart (the design's 6 pt, widened so 44 pt hit areas never overlap). */
export function OptionGroup({ children, grid, accessibilityLabel, style }: { children: React.ReactNode; grid?: boolean; accessibilityLabel?: string; style?: StyleProp<ViewStyle> }) {
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={accessibilityLabel} style={[{ marginHorizontal: 16, flexDirection: 'row', flexWrap: grid ? 'nowrap' : 'wrap', columnGap: 8, rowGap: 8 }, style]}>
      {children}
    </View>
  );
}

/**
 * The fixed 108 pt CTA bar: hairline, one 54 pt pill. `done` turns it into the
 * outlined confirmation state ("Casting sent · creators reply in 48 h ✓").
 */
export function CtaBar({ title, onPress, done, disabled }: { title: string; onPress: () => void; done?: boolean; disabled?: boolean }) {
  return (
    <BottomBar style={{ paddingHorizontal: 16 }}>
      <Button
        title={title}
        variant={done || disabled ? 'outline' : 'filled'}
        onPress={onPress}
        accessibilityState={{ disabled: !!disabled }}
        accessibilityLiveRegion="polite"
        style={{ height: 54, borderRadius: 27 }}
      />
    </BottomBar>
  );
}

/** Full height of CtaBar (hairline, padding, pill and the home-indicator inset), for ScreenScroll's bottomBar. */
export function useCtaBarHeight() {
  const insets = useSafeAreaInsets();
  return 1 + 12 + 54 + Math.max(insets.bottom, 16);
}
