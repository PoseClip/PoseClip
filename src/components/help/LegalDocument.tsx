import React, { useCallback, useRef } from 'react';
import { ScrollViewInstance, StyleProp, View, ViewStyle } from 'react-native';
import { Press } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

/** One section of a legal document (Terms, Privacy policy, Community guidelines). */
export interface LegalSection {
  /** Anchor id; the Contents list scrolls to it. */
  id: string;
  title: string;
  /** Two-digit index when the design prints one ("01"). Terms numbers its sections automatically. */
  n?: string;
  /** Plain-language summary ("In short"), Terms style. */
  short?: string;
  /** Body paragraph, Privacy policy / Guidelines style. */
  body?: string;
  /** Full legal text shown under "Read full text". Terms fall back to the counsel placeholder. */
  full?: string;
}

/** Anchors for a document inside a ScrollView: register each section's View, then scroll to it by id. */
type ViewRef = React.ComponentRef<typeof View>;

export function useLegalAnchors(scrollRef: React.RefObject<ScrollViewInstance | null>) {
  const nodes = useRef<Record<string, ViewRef | null>>({});
  const register = useCallback((id: string) => (v: ViewRef | null) => void (nodes.current[id] = v), []);
  const scrollTo = useCallback(
    (id: string) => {
      const node = nodes.current[id];
      const scroll = scrollRef.current;
      if (!node || !scroll) return;
      const inner = scroll.getInnerViewNode();
      if (inner == null) return;
      node.measureLayout(inner, (_x, y) => scroll.scrollTo({ y: Math.max(0, y - 8), animated: true }));
    },
    [scrollRef],
  );
  return { register, scrollTo };
}

export type LegalAnchors = ReturnType<typeof useLegalAnchors>;

export interface ContentsNavProps {
  sections: LegalSection[];
  onPick: (id: string) => void;
  style?: StyleProp<ViewStyle>;
}

/** The Terms "Contents" list: numbered 44 pt rows on #F7F7F5 that jump to a section. */
export function ContentsNav({ sections, onPick, style }: ContentsNavProps) {
  return (
    <View accessibilityRole="menu" accessibilityLabel="Contents" style={[{ paddingVertical: 14, paddingHorizontal: 16, backgroundColor: '#F7F7F5', gap: 2 }, style]}>
      <Label letterSpacing={1.5} style={{ marginBottom: 6 }}>
        Contents
      </Label>
      {sections.map((s, i) => (
        <Press key={s.id} accessibilityRole="link" accessibilityLabel={s.title} pressScale={1} onPress={() => onPick(s.id)} style={{ minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Text size={14} color={color.sub} style={{ width: 22 }}>
            {s.n ?? String(i + 1).padStart(2, '0')}
          </Text>
          <Text size={14} style={{ flex: 1 }}>
            {s.title}
          </Text>
        </Press>
      ))}
    </View>
  );
}

export interface LegalDocumentProps {
  sections: LegalSection[];
  /** terms: numbered 22 pt index, "In short" box and a Read full text toggle. plain: 17 pt title + 14 pt body (Privacy policy, Guidelines). */
  variant?: 'terms' | 'plain';
  anchors?: LegalAnchors;
  /** Ids of sections whose full text is open (terms). */
  openIds?: string[];
  onToggle?: (id: string) => void;
  /** Full text to show when a section has none of its own (terms). */
  fullTextFor?: (section: LegalSection) => string;
  style?: StyleProp<ViewStyle>;
}

/**
 * A long legal text rendered from a content module (src/components/help/legal),
 * one section after another with hairlines between, each registered as an anchor.
 */
export function LegalDocument({ sections, variant = 'plain', anchors, openIds = [], onToggle, fullTextFor, style }: LegalDocumentProps) {
  return (
    <View style={style}>
      {sections.map((s, i) => {
        const n = s.n ?? String(i + 1).padStart(2, '0');
        const open = openIds.includes(s.id);
        if (variant === 'terms') {
          return (
            <View key={s.id} ref={anchors?.register(s.id)} style={{ paddingVertical: 18, paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: color.line }}>
              <View style={{ flexDirection: 'row', gap: 12, alignItems: 'baseline' }}>
                <Text size={22} weight={300} color={color.sub}>
                  {n}
                </Text>
                <Text size={18} weight={500} accessibilityRole="header" style={{ flex: 1 }}>
                  {s.title}
                </Text>
              </View>
              {s.short ? (
                <View style={{ marginTop: 10, padding: 12, backgroundColor: color.field, borderRadius: 10 }}>
                  <Label letterSpacing={1.5} color={color.sub}>
                    In short
                  </Label>
                  <Text size={14} lineHeight={1.5} style={{ marginTop: 4 }}>
                    {s.short}
                  </Text>
                </View>
              ) : null}
              {open ? (
                <Text size={13} lineHeight={1.6} color={color.body} style={{ marginTop: 12 }}>
                  {s.full ?? fullTextFor?.(s) ?? ''}
                </Text>
              ) : null}
              <Press
                accessibilityLabel={`${open ? 'Hide full text' : 'Read full text'}, ${s.title}`}
                accessibilityState={{ expanded: open }}
                pressScale={1}
                onPress={() => onToggle?.(s.id)}
                style={{ alignSelf: 'flex-start', marginTop: 8, height: 36, justifyContent: 'center', borderBottomWidth: 1, borderBottomColor: color.ink }}
              >
                <Label letterSpacing={1.6}>{open ? 'Hide full text' : 'Read full text'}</Label>
              </Press>
            </View>
          );
        }
        return (
          <View key={s.id} ref={anchors?.register(s.id)} style={{ padding: 16, borderBottomWidth: 1, borderBottomColor: color.line }}>
            {/* The design's number is an inline 11 px span on a 16 px line (~23 pt), and the h2 uses Jost's normal line height (~1.45). */}
            {s.n ? (
              <Label color={color.sub} lineHeight={23 / 11}>
                {s.n}
              </Label>
            ) : null}
            <Text size={17} weight={500} lineHeight={1.45} accessibilityRole="header" style={{ marginBottom: 6 }}>
              {s.title}
            </Text>
            {s.body ? (
              <Text size={14} lineHeight={1.55} color={color.body}>
                {s.body}
              </Text>
            ) : null}
          </View>
        );
      })}
    </View>
  );
}

/** Title row for a legal screen: 34 pt light title with an optional tracked meta on the right and the ink rule below. */
export function LegalTitle({ title, meta, style }: { title: string; meta?: string; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ paddingTop: 4, paddingHorizontal: 16, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: color.ink, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }, style]}>
      <Text size={34} weight={300} lineHeight={1.05} accessibilityRole="header" style={{ flexShrink: 1 }}>
        {title}
      </Text>
      {meta ? (
        <Label color={color.sub} numberOfLines={1}>
          {meta}
        </Label>
      ) : null}
    </View>
  );
}

/** A "Title · value" link row with hairline on top (Legal notices · legal@poseclip.com, Community guidelines ›). */
export function LegalLinkRow({ title, value, onPress, accessibilityLabel, chevron }: { title: string; value?: string; onPress: () => void; accessibilityLabel?: string; chevron?: boolean }) {
  return (
    <Press accessibilityRole="link" accessibilityLabel={accessibilityLabel ?? `${title}${value ? `, ${value}` : ''}`} pressScale={1} onPress={onPress} style={{ minHeight: 44, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10, borderTopWidth: 1, borderTopColor: color.line }}>
      <Text size={14}>{title}</Text>
      <Text size={14} color={color.sub}>
        {chevron ? '›' : value}
      </Text>
    </Press>
  );
}
