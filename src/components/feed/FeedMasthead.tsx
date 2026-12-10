import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { Press, Icon, Wordmark } from '@/ui';
import { Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import type { FeedPage } from './types';

const PAGES: { key: FeedPage; label: string; href: Href }[] = [
  { key: 'pose', label: '01 Pose', href: '/Main' },
  { key: 'photos', label: '02 Photos', href: '/Look' },
  { key: 'angles', label: '03 Angles', href: '/Angles' },
];

export interface FeedTabStripProps {
  active: FeedPage;
  /** 0–1 fill of the active tab's bar (Angles fills it as the clip plays). */
  progress?: number;
  /** Color of the inactive labels. Design: #3F3F3C on stone, #5F5F5B on paper. */
  inactiveColor?: string;
  /** Color of bars for pages after the active one. */
  faintBar?: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * The "01 Pose / 02 Photos / 03 Angles" strip that links the three feed pages.
 * Pages before the active one have an ink bar, later ones a faint bar.
 * Uses router.navigate so the three pages never stack.
 */
export function FeedTabStrip({ active, progress, inactiveColor = '#3F3F3C', faintBar = 'rgba(26,26,26,.22)', style }: FeedTabStripProps) {
  const router = useRouter();
  const activeIndex = PAGES.findIndex((p) => p.key === active);
  return (
    <View accessibilityRole="tablist" accessibilityLabel="Feed pages" style={[{ flexDirection: 'row', gap: 4 }, style]}>
      {PAGES.map((p, i) => {
        const on = i === activeIndex;
        const done = i < activeIndex;
        const barColor = on && progress !== undefined ? faintBar : on || done ? color.ink : faintBar;
        return (
          <Press
            key={p.key}
            accessibilityRole="tab"
            accessibilityLabel={p.label}
            accessibilityState={{ selected: on }}
            pressScale={1}
            onPress={() => {
              if (!on) router.navigate(p.href);
            }}
            style={{ flex: 1, minHeight: 30, gap: 5 }}
          >
            <View style={{ height: 2, backgroundColor: barColor }}>
              {on && progress !== undefined ? <View style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${Math.round(Math.min(1, Math.max(0, progress)) * 100)}%`, backgroundColor: color.ink }} /> : null}
            </View>
            <Label letterSpacing={1.2} weight={on ? 600 : 400} color={on ? color.ink : inactiveColor}>
              {p.label}
            </Label>
          </Press>
        );
      })}
    </View>
  );
}

const FEED_TYPES: { label: string; href: Href; active?: boolean; live?: boolean }[] = [
  { label: 'Looks', href: '/Main', active: true },
  { label: 'Runway', href: '/Runway' },
  { label: 'Reels', href: '/Highlights' },
  { label: 'Editorial', href: '/Highlights' },
  { label: 'Live', href: '/LiveNow', live: true },
];

export interface FeedMastheadProps {
  active: FeedPage;
  /** "masthead": the big Pose header (feed-type nav, 34 pt wordmark, issue line). "compact": back arrow, small wordmark, action slot. */
  variant?: 'masthead' | 'compact';
  /** Issue line under the masthead wordmark. */
  issue?: string;
  /** Where the search button goes (masthead). */
  searchHref?: Href;
  /** Compact: where the up-arrow goes and its label ("Back to pose"). */
  backHref?: Href;
  backLabel?: string;
  /** Compact: right-hand 44 pt actions (an <ActionRail direction="horizontal" />). */
  right?: React.ReactNode;
  /** Fill of the active strip tab, 0–1. */
  progress?: number;
  /** Paper background and sub-gray inactive labels (Photos page). */
  onPaper?: boolean;
  style?: StyleProp<ViewStyle>;
}

/**
 * The feed header. Starts at the top safe-area inset; 16 pt sides.
 * Masthead: Looks · Runway · Reels · Editorial · Live, search, POSECLIP, issue line, page strip.
 * Compact: back arrow, POSECLIP, actions, page strip.
 */
export function FeedMasthead({ active, variant = 'masthead', issue, searchHref = '/Search', backHref, backLabel = 'Back', right, progress, onPaper, style }: FeedMastheadProps) {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const inactive = onPaper ? color.sub : '#3F3F3C';
  const faint = onPaper ? '#E2E2DF' : 'rgba(26,26,26,.22)';

  if (variant === 'compact') {
    return (
      <View style={[{ paddingTop: insets.top, paddingHorizontal: 16, backgroundColor: onPaper ? color.paper : 'transparent' }, style]}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Press accessibilityLabel={backLabel} onPress={() => (backHref ? router.navigate(backHref) : router.back())} style={{ width: 44, height: 44, marginLeft: -12, alignItems: 'center', justifyContent: 'center' }}>
            <ArrowUp />
          </Press>
          <Wordmark variant="header" />
          <View style={{ flexDirection: 'row', alignItems: 'center', marginRight: -10, minWidth: 44, justifyContent: 'flex-end' }}>{right}</View>
        </View>
        <FeedTabStrip active={active} progress={progress} inactiveColor={inactive} faintBar={faint} style={{ marginTop: 4 }} />
      </View>
    );
  }

  return (
    <View style={[{ paddingTop: insets.top, paddingHorizontal: 16 }, style]}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <View accessibilityRole="tablist" accessibilityLabel="Feed type" style={{ flexDirection: 'row', gap: 18 }}>
          {FEED_TYPES.map((t) => (
            <Press
              key={t.label}
              accessibilityRole="tab"
              accessibilityLabel={t.label}
              accessibilityState={{ selected: !!t.active }}
              pressScale={1}
              onPress={() => {
                if (!t.active) router.navigate(t.href);
              }}
              style={{ height: 36, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5, minWidth: t.live ? 44 : undefined, borderBottomWidth: t.active ? 1 : 0, borderBottomColor: color.ink }}
            >
              {t.live ? <View accessible={false} style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: color.oxblood }} /> : null}
              <Label letterSpacing={1.5} weight={t.active ? 600 : 400} color={t.live ? color.oxblood : t.active ? color.ink : '#3F3F3C'}>
                {t.label}
              </Label>
            </Press>
          ))}
        </View>
        <Press accessibilityLabel="Search" onPress={() => router.push(searchHref)} style={{ width: 44, height: 44, marginRight: -12, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="search" size={19} color={color.ink} strokeWidth={1.5} />
        </Press>
      </View>
      <Wordmark variant="masthead" style={{ marginTop: 4 }} />
      {issue ? (
        <Label letterSpacing={2} color="#3F3F3C" align="center" style={{ marginTop: 4 }}>
          {issue}
        </Label>
      ) : null}
      <FeedTabStrip active={active} progress={progress} inactiveColor={inactive} faintBar={faint} style={{ marginTop: 10, zIndex: 3 }} />
    </View>
  );
}

/** The design's up-arrow "back to the previous feed page" glyph (the kit has no arrowUp). */
export function ArrowUp({ size = 20, color: c = color.ink, strokeWidth = 1.5 }: { size?: number; color?: string; strokeWidth?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" accessible={false} importantForAccessibility="no">
      <Path d="M12 20V4M5 11l7-7 7 7" fill="none" stroke={c} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}
